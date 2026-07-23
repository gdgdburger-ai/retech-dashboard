"""
재테크 대시보드 백엔드
- yfinance로 미국/한국(.KS, .KQ) 종목 시세·재무지표를 직접 수집
- CNN 공포탐욕지수, 구글 뉴스 RSS도 함께 수집
- APScheduler로 주기적으로 백그라운드에서 자동 갱신 (요청이 없어도 서버가 켜져 있으면 계속 갱신)
- 결과는 메모리 캐시(CACHE)에 저장하고 /api/data 로 한 번에 내려줌
- 정적 프론트엔드(frontend/)도 같은 서비스에서 서빙 -> Render에 웹서비스 1개만 만들면 끝

주의: 이 파일은 Cowork 샌드박스가 아니라 Render 같은 일반 서버 환경에서 실행되는 것을 전제로 합니다.
      (Cowork 샌드박스는 data.krx.co.kr / query1.finance.yahoo.com 등 금융 데이터 사이트로의
       직접 접속이 네트워크 정책상 막혀 있어서 pykrx/yfinance가 여기서는 동작하지 않습니다.)
"""
import os
import logging
from datetime import datetime, timezone
from urllib.parse import quote as urlquote

import requests
import yfinance as yf
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from apscheduler.schedulers.background import BackgroundScheduler

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("dashboard")

APP_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.normpath(os.path.join(APP_DIR, "..", "frontend"))

app = FastAPI(title="재테크 대시보드 API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DEFAULT_PORTFOLIO = [
    {"ticker": "AAPL", "market": "US"},
    {"ticker": "MSFT", "market": "US"},
    {"ticker": "NVDA", "market": "US"},
    {"ticker": "005930", "market": "KR", "name": "삼성전자"},
    {"ticker": "000660", "market": "KR", "name": "SK하이닉스"},
]
DEFAULT_WATCH = [
    {"ticker": "TSLA", "market": "US"},
    {"ticker": "GOOGL", "market": "US"},
    {"ticker": "AMZN", "market": "US"},
    {"ticker": "035420", "market": "KR", "name": "NAVER"},
]

US_INDEX_ETFS = {"SPY": "S&P 500", "QQQ": "NASDAQ 100", "DIA": "다우존스", "IWM": "러셀2000"}

BREADTH_UNIVERSE = [
    "AAPL","MSFT","GOOGL","AMZN","NVDA","META","TSLA","BRK-B","V","UNH",
    "JPM","XOM","JNJ","PG","MA","HD","MRK","ABBV","AVGO","CVX","COST","PEP","KO","ADBE","WMT",
    "CRM","MCD","BAC","TMO","ACN","NFLX","LIN","ABT","ORCL","DHR","CSCO","DIS","WFC","AMD","TXN",
    "PM","NEE","INTU","VZ","CMCSA","COP","RTX","UPS","NKE","HON","QCOM","LOW","UNP","SPGI","IBM",
    "BA","CAT","AMAT","GE","ELV","INTC","DE","PLD","SBUX","AXP","GS","BKNG","MDLZ","ADI","GILD",
    "BLK","MMC","LMT","SYK","ISRG","MO","TJX","VRTX","REGN","CI","PGR","SO","ETN","ZTS","PANW",
    "CB","SCHW","MU","BSX","EOG","DUK","CL","ITW","FDX","EQIX","APD","NOC","CSX","AON","MMM",
    "USB","PNC","EMR","WM","KLAC","MCK","ADP","TGT",
]

CACHE = {
    "updatedAt": None,
    "usIndices": {},
    "krPrices": {},
    "krFundamentals": {},
    "usQuotes": {},
    "usFundamentals": {},
    "breadth": None,
    "indexPE": None,
    "fearGreed": None,
    "news": [],
    "errors": [],
}

FEAR_GREED_LABEL_KO = {
    "extreme fear": "극단적 공포",
    "fear": "공포",
    "neutral": "중립",
    "greed": "탐욕",
    "extreme greed": "극단적 탐욕",
}


def kr_yf_symbol(ticker: str) -> str:
    return f"{ticker}.KS"


def fetch_quote_batch(symbols: list[str]) -> dict:
    out = {}
    symbols = [s for s in dict.fromkeys(symbols) if s]
    if not symbols:
        return out
    try:
        data = yf.download(
            tickers=" ".join(symbols), period="5d", interval="1d",
            group_by="ticker", progress=False, threads=True, auto_adjust=False,
        )
    except Exception as e:
        log.error(f"fetch_quote_batch download 실패: {e}")
        return out
    for sym in symbols:
        try:
            df = data[sym] if len(symbols) > 1 else data
            df = df.dropna(subset=["Close"])
            if df.empty:
                continue
            last = df.iloc[-1]
            prev = df.iloc[-2] if len(df) > 1 else last
            price = float(last["Close"])
            prev_close = float(prev["Close"])
            chg = price - prev_close
            chg_pct = (chg / prev_close * 100) if prev_close else 0.0
            out[sym] = {
                "price": round(price, 4),
                "prevClose": round(prev_close, 4),
                "change": round(chg, 4),
                "changePct": round(chg_pct, 2),
                "date": str(df.index[-1].date()),
            }
        except Exception as e:
            log.warning(f"quote 파싱 실패 {sym}: {e}")
    return out


def fetch_fundamentals(symbol: str) -> dict | None:
    try:
        info = yf.Ticker(symbol).info or {}
        if not info or info.get("regularMarketPrice") is None and info.get("currentPrice") is None:
            if not info.get("shortName") and not info.get("trailingPE"):
                return None
        div_yield = info.get("dividendYield")
        if div_yield is not None:
            div_yield = div_yield * 100 if div_yield < 1 else div_yield
        return {
            "name": info.get("shortName") or info.get("longName"),
            "per": info.get("trailingPE"),
            "forwardPE": info.get("forwardPE"),
            "pbr": info.get("priceToBook"),
            "div": round(div_yield, 2) if div_yield is not None else None,
            "marketCap": info.get("marketCap"),
        }
    except Exception as e:
        log.warning(f"fundamentals 실패 {symbol}: {e}")
        return None


def fetch_kr_prices_and_fundamentals(kr_tickers: list[dict]) -> tuple[dict, dict]:
    raw_codes = [t["ticker"] for t in kr_tickers]
    ks_syms = [f"{c}.KS" for c in raw_codes]
    quotes = fetch_quote_batch(ks_syms)

    missing = [c for c in raw_codes if f"{c}.KS" not in quotes]
    if missing:
        kq_syms = [f"{c}.KQ" for c in missing]
        kq_quotes = fetch_quote_batch(kq_syms)
        for c in missing:
            if f"{c}.KQ" in kq_quotes:
                quotes[f"{c}.KS"] = kq_quotes[f"{c}.KQ"]

    prices = {}
    fundamentals = {}
    for c in raw_codes:
        q = quotes.get(f"{c}.KS")
        if q:
            prices[c] = q
        fund = fetch_fundamentals(f"{c}.KS")
        if not fund:
            fund = fetch_fundamentals(f"{c}.KQ")
        if fund:
            if fund.get("marketCap"):
                fund["marketCapEok"] = round(fund["marketCap"] / 1e8)
            fundamentals[c] = fund
    return prices, fundamentals


def fetch_fear_greed() -> dict | None:
    try:
        r = requests.get(
            "https://production.dataviz.cnn.io/index/fearandgreed/graphdata",
            headers={"User-Agent": "Mozilla/5.0 (dashboard-bot)"},
            timeout=10,
        )
        r.raise_for_status()
        d = r.json()
        fg = d.get("fear_and_greed", {})
        label_en = (fg.get("rating") or "").lower()
        return {
            "value": round(fg.get("score", 0)) if fg.get("score") is not None else None,
            "label": FEAR_GREED_LABEL_KO.get(label_en, label_en or "-"),
            "date": (fg.get("timestamp") or "")[:10] or None,
            "prevClose": round(fg["previous_close"]) if fg.get("previous_close") is not None else None,
            "prevWeek": round(fg["previous_1_week"]) if fg.get("previous_1_week") is not None else None,
            "prevMonth": round(fg["previous_1_month"]) if fg.get("previous_1_month") is not None else None,
            "prevYear": round(fg["previous_1_year"]) if fg.get("previous_1_year") is not None else None,
        }
    except Exception as e:
        log.warning(f"fear&greed 수집 실패: {e}")
        return None


def fetch_index_pe() -> dict | None:
    out = {}
    ok = False
    for sym, key in [("SPY", "spy"), ("QQQ", "qqq")]:
        try:
            info = yf.Ticker(sym).info or {}
            out[f"{key}Trailing"] = info.get("trailingPE")
            out[f"{key}Forward"] = info.get("forwardPE")
            ok = True
        except Exception as e:
            log.warning(f"indexPE 실패 {sym}: {e}")
    if not ok:
        return None
    out["date"] = datetime.now().strftime("%Y-%m-%d")
    return out


def compute_breadth() -> dict | None:
    try:
        data = yf.download(
            tickers=" ".join(BREADTH_UNIVERSE), period="1y", interval="1d",
            group_by="ticker", progress=False, threads=True, auto_adjust=False,
        )
    except Exception as e:
        log.error(f"breadth download 실패: {e}")
        return None

    above200 = above50 = adv = dec = new_high = new_low = total = 0
    last_date = None
    for sym in BREADTH_UNIVERSE:
        try:
            df = data[sym].dropna(subset=["Close"])
            if len(df) < 60:
                continue
            close = df["Close"]
            last = float(close.iloc[-1])
            prev = float(close.iloc[-2])
            ma50 = float(close.tail(50).mean())
            total += 1
            if len(close) >= 200 and last > float(close.tail(200).mean()):
                above200 += 1
            if last > ma50:
                above50 += 1
            if last > prev:
                adv += 1
            elif last < prev:
                dec += 1
            recent = close.tail(252)
            if last >= float(recent.max()):
                new_high += 1
            if last <= float(recent.min()):
                new_low += 1
            last_date = str(close.index[-1].date())
        except Exception:
            continue

    if total == 0:
        return None
    return {
        "universeSize": total,
        "pctAbove200": round(above200 / total * 100, 1),
        "pctAbove50": round(above50 / total * 100, 1),
        "advancers": adv,
        "decliners": dec,
        "newHighs": new_high,
        "newLows": new_low,
        "date": last_date,
    }


def fetch_news(query: str, limit: int = 8) -> list[dict]:
    try:
        import feedparser
        url = f"https://news.google.com/rss/search?q={urlquote(query)}&hl=ko&gl=KR&ceid=KR:ko"
        feed = feedparser.parse(url)
        items = []
        for e in feed.entries[:limit]:
            source = ""
            if hasattr(e, "source") and isinstance(e.source, dict):
                source = e.source.get("title", "")
            items.append({
                "title": getattr(e, "title", ""),
                "url": getattr(e, "link", ""),
                "source": source or "Google News",
                "date": getattr(e, "published", "")[:16],
            })
        return items
    except Exception as e:
        log.warning(f"뉴스 수집 실패 ({query}): {e}")
        return []


def refresh_all():
    log.info("refresh_all 시작")
    try:
        us_tickers = [t["ticker"] for t in DEFAULT_PORTFOLIO + DEFAULT_WATCH if t["market"] == "US"]
        kr_tickers = [t for t in DEFAULT_PORTFOLIO + DEFAULT_WATCH if t["market"] == "KR"]
        us_syms = list(dict.fromkeys(us_tickers + list(US_INDEX_ETFS.keys())))

        us_quotes = fetch_quote_batch(us_syms)
        CACHE["usQuotes"] = {s: q for s, q in us_quotes.items() if s not in US_INDEX_ETFS}
        CACHE["usIndices"] = {s: {**us_quotes[s], "label": US_INDEX_ETFS[s]} for s in US_INDEX_ETFS if s in us_quotes}
        CACHE["usFundamentals"] = {s: fetch_fundamentals(s) for s in us_tickers}

        kr_prices, kr_fund = fetch_kr_prices_and_fundamentals(kr_tickers)
        CACHE["krPrices"] = kr_prices
        CACHE["krFundamentals"] = kr_fund

        CACHE["breadth"] = compute_breadth()
        CACHE["indexPE"] = fetch_index_pe()
        CACHE["fearGreed"] = fetch_fear_greed()

        news = []
        news += fetch_news("코스피 증시", 6)
        news += fetch_news("삼성전자 OR SK하이닉스", 6)
        news += fetch_news("stock market today", 6)
        CACHE["news"] = news

        CACHE["updatedAt"] = datetime.now(timezone.utc).astimezone().strftime("%Y-%m-%d %H:%M:%S %Z")
        CACHE["errors"] = []
        log.info(f"refresh_all 완료: {CACHE['updatedAt']}")
    except Exception as e:
        log.exception("refresh_all 실패")
        CACHE["errors"] = [str(e)]


scheduler = BackgroundScheduler()
scheduler.add_job(refresh_all, "interval", minutes=30, next_run_time=datetime.now(), id="refresh_all")
scheduler.start()


@app.get("/api/data")
def get_data():
    return JSONResponse(CACHE)


@app.get("/api/refresh")
def manual_refresh():
    refresh_all()
    return {"ok": True, "updatedAt": CACHE["updatedAt"], "errors": CACHE["errors"]}


@app.get("/api/quote")
def get_quote(ticker: str = Query(...), market: str = Query("US")):
    if market == "KR":
        syms = [f"{ticker}.KS", f"{ticker}.KQ"]
    else:
        syms = [ticker.upper()]
    for sym in syms:
        q = fetch_quote_batch([sym])
        if sym in q:
            return q[sym]
    return JSONResponse({"error": "시세를 찾을 수 없습니다"}, status_code=404)


@app.get("/health")
def health():
    return {"status": "ok", "updatedAt": CACHE["updatedAt"]}


if os.path.isdir(FRONTEND_DIR):
    app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True), name="static")
