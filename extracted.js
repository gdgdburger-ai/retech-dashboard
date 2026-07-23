
// ── AUTO_DATA: 예약 작업(스케줄)이 매일 이 블록만 교체 갱신합니다. 수동으로 편집해도 안전합니다. ──
const AUTO_DATA = {
  updatedAt: "2026-07-23 09:29 KST",
  krPrices: {
    "005930": {price: 260500, date: "2026-07-22", name:"삼성전자"},
    "042700": {price: 215000, date: "2026-07-22", name:"한미반도체"},
    "035420": {price: 196900, date: "2026-07-22", name:"NAVER"},
    "018260": {price: 196000, date: "2026-07-22", name:"삼성에스디에스"},
    "015760": {price: 33900, date: "2026-07-22", name:"한국전력"},
    "010060": {price: 190000, date: "2026-07-22", name:"OCI홀딩스"},
    "010950": {price: 141700, date: "2026-07-22", name:"S-Oil"},
    "036460": {price: 32400, date: "2026-07-22", name:"한국가스공사"},
    "247540": {price: 107500, date: "2026-07-22", name:"에코프로비엠"},
    "051910": {price: 252000, date: "2026-07-22", name:"LG화학"},
    "005490": {price: 303000, date: "2026-07-22", name:"POSCO홀딩스"},
    "011170": {price: 59200, date: "2026-07-22", name:"롯데케미칼"},
    "055550": {price: 104500, date: "2026-07-23", name:"신한지주"},
    "006800": {price: 37600, date: "2026-07-22", name:"미래에셋증권"},
    "000810": {price: 630000, date: "2026-07-22", name:"삼성화재"},
    "029780": {price: 47500, date: "2026-07-22", name:"삼성카드"},
    "207940": {price: 1399000, date: "2026-07-23", name:"삼성바이오로직스"},
    "068270": {price: 171000, date: "2026-07-23", name:"셀트리온"},
    "000100": {price: 70300, date: "2026-07-22", name:"유한양행"},
    "005380": {price: 420000, date: "2026-07-22", name:"현대차"},
    "004170": {price: 547000, date: "2026-07-22", name:"신세계"},
    "090430": {price: 116900, date: "2026-07-22", name:"아모레퍼시픽"},
    "352820": {price: 199600, date: "2026-07-22", name:"하이브"},
    "009540": {price: 353500, date: "2026-07-22", name:"HD한국조선해양"},
    "012450": {price: 888000, date: "2026-07-22", name:"한화에어로스페이스"},
    "000720": {price: 98400, date: "2026-07-23", name:"현대건설"},
    "017670": {price: 94100, date: "2026-07-22", name:"SK텔레콤"},
    "035720": {price: 36400, date: "2026-07-22", name:"카카오"},
    "000660": {price: 1911000, date: "2026-07-23", name:"SK하이닉스"},
  },
  macroEvents: [
    {date:"2026-07-23", time:"08:00", country:"KR", event:"GDP (QoQ) (Q2)", importance:"high", actual:"0.6%", forecast:"0.4%", previous:"1.8%"},
    {date:"2026-07-23", time:"08:00", country:"KR", event:"GDP (YoY) (Q2)", importance:"high", actual:"3.7%", forecast:"3.5%", previous:"3.8%"},
    {date:"2026-07-23", time:"21:15", country:"EU", event:"ECB Interest Rate Decision (Jul)", importance:"high", actual:"2.40%", forecast:"2.40%", previous:"2.40%"},
    {date:"2026-07-23", time:"21:15", country:"EU", event:"ECB Deposit Facility Rate (Jul)", importance:"high", actual:"2.25%", forecast:"2.25%", previous:"2.25%"},
    {date:"2026-07-23", time:"21:45", country:"EU", event:"ECB Press Conference", importance:"high", actual:"", forecast:"", previous:""},
    {date:"2026-07-23", time:"21:30", country:"CA", event:"Retail Sales (MoM) (May)", importance:"high", actual:"1.0%", forecast:"", previous:"0.5%"},
    {date:"2026-07-23", time:"21:30", country:"US", event:"Initial Jobless Claims", importance:"medium", actual:"211K", forecast:"", previous:"208K"},
    {date:"2026-07-23", time:"21:30", country:"CA", event:"Core Retail Sales (MoM) (May)", importance:"medium", actual:"1.3%", forecast:"", previous:"0.1%"},
    {date:"2026-07-23", time:"14:00", country:"SG", event:"CPI (YoY) (Jun)", importance:"medium", actual:"", forecast:"2.0%", previous:"1.8%"},
    {date:"2026-07-23", time:"23:00", country:"EU", event:"Consumer Confidence (Jul)", importance:"medium", actual:"-17.0", forecast:"", previous:"-17.7"},
    {date:"2026-07-23", time:"23:30", country:"US", event:"Natural Gas Storage", importance:"medium", actual:"29B", forecast:"", previous:"41B"},
    {date:"2026-07-23", time:"22:00", country:"ZA", event:"Interest Rate Decision (Jul)", importance:"medium", actual:"7.25%", forecast:"", previous:"7.00%"},
  ],
  krEarnings: [
    {date:"2026-07-23", symbol:"010060", name:"OCI홀딩스", time:null},
    {date:"2026-07-23", symbol:"055550", name:"신한지주", time:null},
    {date:"2026-07-23", symbol:"207940", name:"삼성바이오로직스", time:null},
    {date:"2026-07-23", symbol:"005380", name:"현대차", time:null},
    {date:"2026-07-24", symbol:"029780", name:"삼성카드", time:null},
    {date:"2026-07-24", symbol:"009540", name:"HD한국조선해양", time:null},
    {date:"2026-07-28", symbol:"000720", name:"현대건설", time:null},
    {date:"2026-07-29", symbol:"000660", name:"SK하이닉스", time:null},
    {date:"2026-07-30", symbol:"005930", name:"삼성전자", time:null},
    {date:"2026-07-30", symbol:"018260", name:"삼성에스디에스", time:null},
    {date:"2026-07-30", symbol:"005490", name:"POSCO홀딩스", time:null},
    {date:"2026-07-31", symbol:"247540", name:"에코프로비엠", time:null},
    {date:"2026-07-31", symbol:"051910", name:"LG화학", time:null},
    {date:"2026-07-31", symbol:"012450", name:"한화에어로스페이스", time:null},
    {date:"2026-08-06", symbol:"017670", name:"SK텔레콤", time:null},
    {date:"2026-08-06", symbol:"035720", name:"카카오", time:null},
    {date:"2026-08-07", symbol:"035420", name:"NAVER", time:null},
    {date:"2026-08-07", symbol:"011170", name:"롯데케미칼", time:null},
    {date:"2026-08-07", symbol:"006800", name:"미래에셋증권", time:null},
    {date:"2026-08-10", symbol:"090430", name:"아모레퍼시픽", time:null},
    {date:"2026-08-11", symbol:"352820", name:"하이브", time:null},
    {date:"2026-08-12", symbol:"036460", name:"한국가스공사", time:null},
    {date:"2026-08-13", symbol:"000810", name:"삼성화재", time:null},
    {date:"2026-08-14", symbol:"042700", name:"한미반도체", time:null},
    {date:"2026-08-14", symbol:"015760", name:"한국전력", time:null},
    {date:"2026-08-14", symbol:"068270", name:"셀트리온", time:null},
    {date:"2026-08-14", symbol:"000100", name:"유한양행", time:null},
    {date:"2026-08-14", symbol:"004170", name:"신세계", time:null},
    {date:"2026-10-26", symbol:"010950", name:"S-Oil", time:null},
  ],
  krFundamentals: {
    "005930": {per:20.90, pbr:3.40, div:0.87, marketCapEok: 16526100, date:"2026-07-22"},
    "042700": {per:114.79, pbr:32.07, div:0.36, marketCapEok: 203900, date:"2026-07-22"},
    "035420": {per:16.40, pbr:0.95, div:1.36, marketCapEok: 294600, date:"2026-07-22"},
    "018260": {per:23.67, pbr:1.48, div:1.67, marketCapEok: 151600, date:"2026-07-22"},
    "015760": {per:2.50, pbr:0.42, div:4.58, marketCapEok: 217600, date:"2026-07-22"},
    "010060": {per:null, pbr:0.72, div:0.51, marketCapEok: 35500, date:"2026-07-22"},
    "010950": {per:17.62, pbr:1.69, div:0.23, marketCapEok: 162100, date:"2026-07-22"},
    "036460": {per:9.52, pbr:0.25, div:3.58, marketCapEok: 28300, date:"2026-07-22"},
    "247540": {per:183.61, pbr:5.04, div:0.09, marketCapEok: 105200, date:"2026-07-22"},
    "051910": {per:null, pbr:0.39, div:0.80, marketCapEok: 186700, date:"2026-07-22"},
    "005490": {per:27.86, pbr:0.36, div:3.30, marketCapEok: 227900, date:"2026-07-22"},
    "011170": {per:null, pbr:0.14, div:1.77, marketCapEok: 25000, date:"2026-07-22"},
    "055550": {per:10.25, pbr:0.81, div:3.36, marketCapEok: 496000, date:"2026-07-23"},
    "006800": {per:13.01, pbr:1.23, div:0.80, marketCapEok: 177100, date:"2026-07-22"},
    "000810": {per:14.26, pbr:1.08, div:3.16, marketCapEok: 261400, date:"2026-07-22"},
    "029780": {per:8.20, pbr:0.58, div:5.91, marketCapEok: 50700, date:"2026-07-22"},
    "207940": {per:52.46, pbr:8.02, div:null, marketCapEok: 635100, date:"2026-07-23"},
    "068270": {per:31.01, pbr:2.19, div:0.42, marketCapEok: 390100, date:"2026-07-23"},
    "000100": {per:25.03, pbr:2.24, div:0.72, marketCapEok: 52300, date:"2026-07-22"},
    "005380": {per:13.48, pbr:0.73, div:2.51, marketCapEok: 963000, date:"2026-07-22"},
    "004170": {per:62.61, pbr:0.71, div:0.93, marketCapEok: 48000, date:"2026-07-22"},
    "090430": {per:40.87, pbr:1.31, div:1.04, marketCapEok: 72600, date:"2026-07-22"},
    "352820": {per:null, pbr:2.38, div:0.25, marketCapEok: 85800, date:"2026-07-22"},
    "009540": {per:9.93, pbr:1.44, div:3.64, marketCapEok: 250000, date:"2026-07-22"},
    "012450": {per:28.20, pbr:2.63, div:0.78, marketCapEok: 458400, date:"2026-07-22"},
    "000720": {per:26.22, pbr:1.00, div:0.85, marketCapEok: 110300, date:"2026-07-23"},
    "017670": {per:57.83, pbr:1.50, div:4.16, marketCapEok: 200400, date:"2026-07-22"},
    "035720": {per:30.13, pbr:1.01, div:0.21, marketCapEok: 156400, date:"2026-07-22"},
    "000660": {per:17.32, pbr:8.11, div:0.16, marketCapEok: 13338200, date:"2026-07-23"},
  },
  krNews: [
    {title:"Samsung unveils wider foldable phone, hikes prices as chip costs rise", url:"https://www.investing.com/news/stock-market-news/samsung-unveils-wider-foldable-phone-hikes-prices-as-chip-costs-rise-4806017", source:"Investing.com", date:"2026-07-22", ticker:"005930"},
    {title:"Asia stocks erase early gains as oil surge weighs; Alphabet results ahead", url:"https://www.investing.com/news/stock-market-news/asia-stocks-climb-on-tech-gains-kospi-surges-5-middle-east-tensions-simmer-4804620", source:"Investing.com", date:"2026-07-22", ticker:null},
    {title:"Samsung in talks to invest up to €1 bln in Mistral, FT reports", url:"https://www.investing.com/news/stock-market-news/samsung-in-talks-to-invest-up-to-1-bln-in-mistral-ft-reports-4804640", source:"Investing.com", date:"2026-07-22", ticker:"005930"},
    {title:"Samsung in talks to invest in Mistral at 20 billion euro valuation, FT reports", url:"https://www.investing.com/news/stock-market-news/samsung-in-talks-to-invest-in-mistral-at-20-billion-euro-valuation-ft-reports-4804624", source:"Investing.com", date:"2026-07-22", ticker:"005930"},
    {title:"Samsung launches first US credit card with Barclays, signals ambitions for deeper financial services push", url:"https://www.investing.com/news/stock-market-news/samsung-launches-first-us-credit-card-with-barclays-signals-ambitions-for-deeper-financial-services-push-4801728", source:"Investing.com", date:"2026-07-21", ticker:"005930"},
    {title:"Global chip stocks extend rebound following last week's rout", url:"https://www.investing.com/news/stock-market-news/chip-stocks-extend-global-rebound-following-last-weeks-rout-4802366", source:"Investing.com", date:"2026-07-21", ticker:null},
    {title:"Samsung stands out in strong HBM quarter, Bernstein says", url:"https://www.investing.com/news/stock-market-news/samsung-stands-out-in-strong-hbm-quarter-bernstein-says-93CH-4803251", source:"Investing.com", date:"2026-07-21", ticker:"005930"},
    {title:"Samsung creates robotics division to accelerate growth plans", url:"https://www.investing.com/news/stock-market-news/samsung-creates-robotics-division-to-accelerate-growth-plans-93CH-4802212", source:"Investing.com", date:"2026-07-21", ticker:"005930"},
    {title:"KOSPI rebounds as chipmakers recover; Morgan Stanley says correction nears bottom", url:"https://www.investing.com/news/stock-market-news/kospi-rebounds-as-chipmakers-recover-morgan-stanley-says-correction-nears-bottom-4801869", source:"Investing.com", date:"2026-07-21", ticker:null},
    {title:"Why is SK Hynix stock slipping today?", url:"https://www.investing.com/news/stock-market-news/why-is-sk-hynix-stock-slipping-today-93CH-4804935", source:"Investing.com", date:"2026-07-22", ticker:"000660"},
    {title:"Citi's Chew says U.S. stock positioning unwind may not be over", url:"https://www.investing.com/news/stock-market-news/citis-chew-says-us-stock-positioning-unwind-may-not-be-over-4802988", source:"Investing.com", date:"2026-07-22", ticker:null},
    {title:"KOSPI still key positioning risk despite unwinds: Citi", url:"https://www.investing.com/news/stock-market-news/kospi-still-key-positioning-risk-despite-unwinds-citi-93CH-4802509", source:"Investing.com", date:"2026-07-21", ticker:null},
    {title:"Micron earnings sustainability: HBM shift or another cyclical peak?", url:"https://www.investing.com/news/stock-market-news/micron-earnings-sustainability-hbm-shift-or-another-cyclical-peak-93CH-4806701", source:"Investing.com", date:"2026-07-22", ticker:null},
  ],
  fearGreed: {value:43, label:"공포", date:"2026-07-22", prevClose:41, prevWeek:41, prevMonth:33, prevYear:73},
  breadth: {universeSize:5602, pctAbove200:50.2, pctAbove50:50.1, advancers:2177, decliners:3203, newHighs:111, newLows:138, date:"2026-07-22"},
  // breadth는 요청된 S&P100 근사 유니버스(yfinance) 대신 Finviz 미국 전체 상장종목(NYSE+NASDAQ, 약 5,600종목) 기준으로 대체 수집함 — 샌드박스 네트워크 정책상 data.krx.co.kr/query1.finance.yahoo.com 직접 접근이 차단되어 있음.
  indexPE: {spyTrailing:413.43, spyForward:null, qqqTrailing:32.53, qqqForward:null, date:"2026-07-22"},
};
// ── AUTO_DATA 끝 ──

const AV = "185c7678-df49-403f-a6c7-28de737cb8dd";
function sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }
// fresh=true면 캐시를 우회하도록 매번 다른 더미 파라미터를 얹어서 보낸다.
// (Cowork 아티팩트는 같은 툴+인자 호출을 잠시 캐싱하는데, 무한정 캐시가 유지되면 "새로고침"을 눌러도
//  화면이 안 바뀌는 것처럼 보인다. 반대로 fresh를 항상 켜두면 API 한도를 더 빨리 쓰게 되니
//  자동 로드는 캐시를 쓰고, 사람이 직접 누른 새로고침/불러오기 버튼에서만 fresh:true를 쓴다.)
async function callAV(tool, args, fresh){
  const finalArgs = fresh ? {...(args||{}), _cb: Date.now()+"_"+Math.random().toString(36).slice(2)} : (args||{});
  const r = await window.cowork.callMcpTool(`mcp__${AV}__${tool}`, finalArgs);
  if(r.isError) throw new Error((r.content && r.content[0] && r.content[0].text) || "tool error");
  let data = r.structuredContent ?? JSON.parse(r.content[0].text);
  if(data && (data.Note || data.Information || data.error)){
    const raw = data.Note || data.Information || (data.error && data.error.message) || "API 한도 또는 오류";
    const isLimit = /rate limit|per day|per minute|frequency|premium|entitl/i.test(raw);
    throw new Error(isLimit ? "API 한도 초과 (무료 요금제 일일/분당 제한 — 잠시 후 다시 시도)" : raw);
  }
  return data;
}
function csvToObjects(csv){
  const lines = csv.trim().split(/\r?\n/);
  const headers = lines[0].split(",");
  return lines.slice(1).filter(Boolean).map(line=>{
    const cells = line.split(",");
    const obj = {};
    headers.forEach((h,i)=> obj[h.trim()] = (cells[i]||"").trim());
    return obj;
  });
}
function fmt(n, d=2){
  if(n===null||n===undefined||isNaN(n)) return "-";
  return Number(n).toLocaleString("ko-KR",{maximumFractionDigits:d, minimumFractionDigits:0});
}
function pct(n){ return (n>0?"+":"") + n.toFixed(2) + "%"; }
function chgClass(n){ return n>0?"up":n<0?"down":"flat"; }
function arrow(n){ return n>0?"▲":n<0?"▼":"–"; }

const LS_PORT = "stockdash_portfolio_v1";
const LS_WATCH = "stockdash_watch_v1";
const defaultPortfolio = [
  {ticker:"AAPL", market:"US", qty:10, cost:150},
  {ticker:"MSFT", market:"US", qty:5, cost:300},
  {ticker:"NVDA", market:"US", qty:8, cost:120},
  {ticker:"005930", market:"KR", qty:20, cost:70000, manualPrice:75000, name:"삼성전자"},
  {ticker:"000660", market:"KR", qty:10, cost:130000, manualPrice:145000, name:"SK하이닉스"},
];
const defaultWatch = [
  {ticker:"TSLA", market:"US"},
  {ticker:"GOOGL", market:"US"},
  {ticker:"AMZN", market:"US"},
  {ticker:"035420", market:"KR", name:"NAVER"},
];
let portfolio = JSON.parse(localStorage.getItem(LS_PORT) || "null") || defaultPortfolio;
let watch = JSON.parse(localStorage.getItem(LS_WATCH) || "null") || defaultWatch;
function savePortfolio(){ localStorage.setItem(LS_PORT, JSON.stringify(portfolio)); }
function saveWatch(){ localStorage.setItem(LS_WATCH, JSON.stringify(watch)); }

let quoteCache = {}; // ticker -> {price, change, changePct}
let fxRate = null; // USD -> KRW

async function getQuote(ticker, fresh){
  if(!fresh && quoteCache[ticker]) return quoteCache[ticker];
  const d = await callAV("GLOBAL_QUOTE", {symbol:ticker, datatype:"json"}, fresh);
  const q = d["Global Quote"];
  if(!q || !q["05. price"]) throw new Error("시세 없음: " + ticker);
  const price = parseFloat(q["05. price"]);
  const change = parseFloat(q["09. change"]);
  const changePct = parseFloat((q["10. change percent"]||"0").replace("%",""));
  quoteCache[ticker] = {price, change, changePct};
  return quoteCache[ticker];
}

async function loadFx(fresh){
  try{
    const d = await callAV("CURRENCY_EXCHANGE_RATE", {from_currency:"USD", to_currency:"KRW", datatype:"json"}, fresh);
    fxRate = parseFloat(d["Realtime Currency Exchange Rate"]["5. Exchange Rate"]);
    document.getElementById("fxBadge").textContent = `USD/KRW ${fmt(fxRate,1)}`;
  }catch(e){
    document.getElementById("fxBadge").textContent = "USD/KRW " + e.message;
  }
}
async function loadMarketStatus(fresh){
  const badge = document.getElementById("usMarketBadge");
  try{
    const d = await callAV("MARKET_STATUS", {}, fresh);
    const us = (d.markets||[]).find(m=>m.region==="United States" && m.market_type==="Equity");
    const open = us && us.current_status === "open";
    badge.textContent = "미국 증시 " + (open ? "개장중" : "휴장");
    badge.className = "badge " + (open?"open":"closed");
  }catch(e){
    badge.textContent = e.message;
  }
}

const INDEX_PROXIES = [
  {sym:"SPY", label:"S&P 500 (SPY)"},
  {sym:"QQQ", label:"NASDAQ 100 (QQQ)"},
  {sym:"DIA", label:"다우존스 (DIA)"},
  {sym:"IWM", label:"러셀2000 (IWM)"},
  {sym:"VIXY", label:"VIX 변동성 (VIXY)"},
];
async function loadIndices(fresh){
  const el = document.getElementById("indexCards");
  el.innerHTML = INDEX_PROXIES.map(ix=>`<div class="card idx-card" id="idx-${ix.sym}"><div class="name">${ix.label}</div><div class="price"><span class="spinner"></span></div></div>`).join("");
  for(const ix of INDEX_PROXIES){
    try{
      const q = await getQuote(ix.sym, fresh);
      document.getElementById(`idx-${ix.sym}`).innerHTML =
        `<div class="name">${ix.label}</div><div class="price">$${fmt(q.price)}</div>
         <div class="chg ${chgClass(q.change)}">${arrow(q.change)} ${fmt(Math.abs(q.change))} (${pct(q.changePct)})</div>`;
    }catch(e){
      document.getElementById(`idx-${ix.sym}`).innerHTML = `<div class="name">${ix.label}</div><div class="price muted" style="font-size:12px;">조회 실패</div>`;
    }
  }
}

function usdToKrw(v){ return fxRate ? v*fxRate : null; }

// ── 경제지표 계열 툴(WTI/BRENT/NATURAL_GAS/COPPER/WHEAT/CORN/TREASURY_YIELD/FEDERAL_FUNDS_RATE/CPI) 공용 헬퍼 ──
// 이 툴들은 파라미터로 기간을 줄일 수 없어 전체 기간을 반환하는데, 응답이 크면 커넥터가 자동으로
// {preview:true, sample_data:"<json문자열>"} 형태의 축약본을 주고, 그 안에 최신 2개 데이터포인트가 들어있다.
// 두 경우를 모두 처리해서 항상 {data:[...]} 형태로 정규화한다.
function econSeries(d){
  if(d && Array.isArray(d.data)) return {name:d.name, unit:d.unit, data:d.data};
  if(d && d.preview && d.sample_data){
    try{ const p = JSON.parse(d.sample_data); return {name:p.name, unit:p.unit, data:p.data||[]}; }catch(e){ return {data:[]}; }
  }
  return {data:[]};
}
async function fetchEconLatest(tool, args, fresh=true){
  const raw = await callAV(tool, args, fresh);
  const {name, unit, data} = econSeries(raw);
  if(!data.length) throw new Error("데이터 없음");
  const latest = parseFloat(data[0].value);
  const prev = data[1] ? parseFloat(data[1].value) : null;
  return {name, unit, date:data[0].date, value:latest, prev, chg: prev!=null ? latest-prev : null};
}
function econRowHtml(label, r, decimals=2, suffix=""){
  if(!r) return `<div class="cal-item"><span>${label}</span><span class="muted">조회 실패</span></div>`;
  const chgTxt = r.chg!=null ? `<span class="${chgClass(r.chg)}">${arrow(r.chg)} ${fmt(Math.abs(r.chg),decimals)}</span>` : "";
  return `<div class="cal-item"><span>${label} <span class="muted" style="font-size:10.5px;">(${r.date})</span></span><span>${fmt(r.value,decimals)}${suffix} ${chgTxt}</span></div>`;
}

// ── 거래량 상위 종목 ──
document.getElementById("topMoversBtn").onclick = async ()=>{
  const el = document.getElementById("topMoversList");
  el.innerHTML = `<span class="spinner"></span> 불러오는 중...`;
  try{
    const d = await callAV("TOP_GAINERS_LOSERS", {}, true);
    const rows = (d.most_actively_traded||[]).slice(0,10);
    if(!rows.length){ el.innerHTML = `<span class="muted">데이터가 없습니다.</span>`; return; }
    el.innerHTML = `<table><thead><tr><th>종목</th><th>가격</th><th>등락</th><th>등락률</th><th>거래량</th></tr></thead><tbody>
      ${rows.map(r=>{
        const chg = parseFloat(r.change_amount), pctv = parseFloat((r.change_percentage||"0").replace("%",""));
        return `<tr><td>${r.ticker}</td><td>$${fmt(r.price)}</td><td class="${chgClass(chg)}">${arrow(chg)} ${fmt(Math.abs(chg))}</td><td class="${chgClass(pctv)}">${pct(pctv)}</td><td>${fmt(parseInt(r.volume||0),0)}</td></tr>`;
      }).join("")}
    </tbody></table>
    <div class="hint">기준: ${d.last_updated||""}</div>`;
  }catch(e){
    el.innerHTML = `<span class="hint warn">로드 실패: ${e.message}</span>`;
  }
};

// ── 원자재 · 환율/크립토 · 매크로 지표 ──
document.getElementById("macroEconBtn").onclick = async ()=>{
  const el = document.getElementById("macroEconBox");
  el.innerHTML = `<span class="spinner"></span> 불러오는 중... (순차 호출이라 20~30초 정도 걸릴 수 있습니다)`;
  const out = {commodities:{}, fx:{}, macro:{}};
  const steps = [
    ["commodities","WTI (원유)",       ()=>fetchEconLatest("WTI",{interval:"daily",datatype:"json"})],
    ["commodities","브렌트유",          ()=>fetchEconLatest("BRENT",{interval:"daily",datatype:"json"})],
    ["commodities","천연가스",          ()=>fetchEconLatest("NATURAL_GAS",{interval:"daily",datatype:"json"})],
    ["commodities","구리 (월간)",       ()=>fetchEconLatest("COPPER",{interval:"monthly",datatype:"json"})],
    ["commodities","밀 (월간)",         ()=>fetchEconLatest("WHEAT",{interval:"monthly",datatype:"json"})],
    ["commodities","옥수수 (월간)",     ()=>fetchEconLatest("CORN",{interval:"monthly",datatype:"json"})],
    ["fx","USD/JPY",  ()=>callAV("CURRENCY_EXCHANGE_RATE",{from_currency:"USD",to_currency:"JPY",datatype:"json"},true)],
    ["fx","EUR/USD",  ()=>callAV("CURRENCY_EXCHANGE_RATE",{from_currency:"EUR",to_currency:"USD",datatype:"json"},true)],
    ["fx","BTC/USD",  ()=>callAV("CURRENCY_EXCHANGE_RATE",{from_currency:"BTC",to_currency:"USD",datatype:"json"},true)],
    ["fx","ETH/USD",  ()=>callAV("CURRENCY_EXCHANGE_RATE",{from_currency:"ETH",to_currency:"USD",datatype:"json"},true)],
    ["macro","미 국채 2년물",  ()=>fetchEconLatest("TREASURY_YIELD",{interval:"daily",maturity:"2year",datatype:"json"})],
    ["macro","미 국채 10년물", ()=>fetchEconLatest("TREASURY_YIELD",{interval:"daily",maturity:"10year",datatype:"json"})],
    ["macro","기준금리(Fed)",  ()=>fetchEconLatest("FEDERAL_FUNDS_RATE",{interval:"daily",datatype:"json"})],
    ["macro","CPI(전월대비)",  ()=>fetchEconLatest("CPI",{interval:"monthly",datatype:"json"})],
  ];
  let goldPrice=null, silverPrice=null;
  try{ goldPrice = parseFloat((await callAV("GOLD_SILVER_SPOT",{symbol:"GOLD"},true)).price); }catch(e){}
  await sleep(180);
  try{ silverPrice = parseFloat((await callAV("GOLD_SILVER_SPOT",{symbol:"SILVER"},true)).price); }catch(e){}
  out.commodities["금 (spot)"] = goldPrice!=null ? {value:goldPrice, date:"실시간"} : null;
  out.commodities["은 (spot)"] = silverPrice!=null ? {value:silverPrice, date:"실시간"} : null;

  for(const [group,label,fn] of steps){
    await sleep(180);
    try{ out[group][label] = await fn(); }
    catch(e){ out[group][label] = null; }
  }

  const fxRow = (label, r, decimals)=>{
    if(!r) return `<div class="cal-item"><span>${label}</span><span class="muted">조회 실패</span></div>`;
    const v = r["Realtime Currency Exchange Rate"];
    return `<div class="cal-item"><span>${label}</span><span>${fmt(parseFloat(v["5. Exchange Rate"]),decimals)}</span></div>`;
  };
  el.innerHTML = `
    <div class="sector-block"><div class="sector-title">원자재</div>
      ${Object.entries(out.commodities).map(([label,r])=> econRowHtml(label, r)).join("")}
    </div>
    <div class="sector-block"><div class="sector-title">환율 · 크립토</div>
      <div class="cal-item"><span>USD/KRW</span><span>${fxRate?fmt(fxRate,1):"-"}</span></div>
      ${fxRow("USD/JPY", out.fx["USD/JPY"], 2)}
      ${fxRow("EUR/USD", out.fx["EUR/USD"], 4)}
      ${fxRow("BTC/USD", out.fx["BTC/USD"], 0)}
      ${fxRow("ETH/USD", out.fx["ETH/USD"], 0)}
    </div>
    <div class="sector-block"><div class="sector-title">매크로 지표 (미국)</div>
      ${econRowHtml("미 국채 2년물", out.macro["미 국채 2년물"], 2, "%")}
      ${econRowHtml("미 국채 10년물", out.macro["미 국채 10년물"], 2, "%")}
      ${econRowHtml("기준금리(Fed)", out.macro["기준금리(Fed)"], 2, "%")}
      ${econRowHtml("CPI(전월대비)", out.macro["CPI(전월대비)"], 2)}
    </div>
    <div class="hint">데이터 출처: Alpha Vantage. 국채금리 2년물 &gt; 10년물이면 장단기 금리 역전(침체 신호로 해석되기도 함).</div>`;
};

// ── AI 시장 브리핑 (Alpha Vantage 추가 호출 없이, 이미 불러온 지수·보유종목 데이터를 askClaude로 요약) ──
async function generateBriefing(){
  const box = document.getElementById("briefingBox");
  try{
    const digest = {
      기준시각: new Date().toISOString(),
      미국지수ETF: INDEX_PROXIES.map(ix=> quoteCache[ix.sym] ? {종목:ix.label, 등락률:quoteCache[ix.sym].changePct} : null).filter(Boolean),
      보유종목_미국: portfolio.filter(p=>p.market==="US").map(p=>({티커:p.ticker, 등락률:quoteCache[p.ticker]?quoteCache[p.ticker].changePct:null})),
      관심종목_미국: watch.filter(w=>w.market==="US").map(w=>({티커:w.ticker, 등락률:quoteCache[w.ticker]?quoteCache[w.ticker].changePct:null})),
      미국시장상태: document.getElementById("usMarketBadge").textContent,
    };
    const prompt = "다음은 개인 주식 대시보드에 실시간으로 불러온 데이터야. 이걸 바탕으로 한국어로 3~4문장짜리 짧은 시장 브리핑을 써줘. 지수 동향, 보유·관심종목 중 눈에 띄는 움직임을 짧게 언급하고, investment advice는 하지 말고 사실 요약만 해. 마지막에 '자동 생성 요약, 투자 조언 아님'이라는 문구를 덧붙여줘.";
    const res = await window.cowork.askClaude(prompt, [digest]);
    const text = (typeof res === "string") ? res : (res && (res.text || res.content || JSON.stringify(res)));
    box.innerHTML = `<div class="brief-text">${(text||"브리핑 생성 결과가 비어있습니다.").replace(/\n/g,"<br>")}</div>`;
    document.getElementById("briefingTime").textContent = "· " + new Date().toLocaleString("ko-KR");
  }catch(e){
    box.innerHTML = `<span class="hint warn">브리핑 생성 실패: ${e.message}</span>`;
  }
}

function portfolioRowSkeleton(p,i){
  return `<tr id="prow-${i}"><td>${p.ticker}${p.name?`<br><span class="muted" style="font-size:11px;">${p.name}</span>`:""}</td>
    <td>${fmt(p.qty,0)}</td><td>${fmt(p.cost)}</td>
    <td colspan="4"><span class="spinner"></span></td>
    <td><button class="remove" onclick="removePortfolio(${i})">✕</button></td></tr>`;
}
function portfolioRows(market){ return portfolio.map((p,i)=>({p,i})).filter(x=>x.p.market===market); }

async function renderPortfolio(fresh){
  const bodyUS = document.getElementById("portfolioBodyUS");
  const bodyKR = document.getElementById("portfolioBodyKR");
  const rowsUS = portfolioRows("US");
  const rowsKR = portfolioRows("KR");
  bodyUS.innerHTML = rowsUS.length ? rowsUS.map(({p,i})=>portfolioRowSkeleton(p,i)).join("") : `<tr><td colspan="8" class="muted">보유 중인 미국 종목이 없습니다.</td></tr>`;
  bodyKR.innerHTML = rowsKR.length ? rowsKR.map(({p,i})=>portfolioRowSkeleton(p,i)).join("") : `<tr><td colspan="8" class="muted">보유 중인 한국 종목이 없습니다.</td></tr>`;

  let totalValueUSD=0, totalCostUSD=0, totalValueKRW=0, totalCostKRW=0;

  for(let i=0;i<portfolio.length;i++){
    const p = portfolio[i];
    let price, err=null;
    try{
      price = p.market==="US" ? (await getQuote(p.ticker, fresh)).price : (p.manualPrice ?? p.cost);
    }catch(e){ err = e.message; price = p.cost; }
    const value = price*p.qty;
    const cost = p.cost*p.qty;
    const pl = value-cost;
    const plPct = cost ? (pl/cost*100) : 0;
    if(p.market==="US"){ totalValueUSD+=value; totalCostUSD+=cost; }
    else { totalValueKRW+=value; totalCostKRW+=cost; }

    const row = document.getElementById(`prow-${i}`);
    if(!row) continue;
    const auto = p.market==="KR" ? AUTO_DATA.krPrices[p.ticker] : null;
    const manualInput = p.market==="KR" ? `<input type="number" value="${p.manualPrice ?? p.cost}" style="width:64px" onchange="updateManualPrice(${i}, this.value)">
      ${auto ? `<div class="muted" style="font-size:10.5px;">자동:${fmt(auto.price,0)} <button class="small" style="padding:1px 5px;" onclick="applyAutoPrice(${i}, ${auto.price})">적용</button></div>` : ""}` : "";
    row.innerHTML = `<td>${p.ticker}${p.name?`<br><span class="muted" style="font-size:11px;">${p.name}</span>`:""}</td>
      <td>${fmt(p.qty,0)}</td>
      <td>${fmt(p.cost)}</td>
      <td>${err?`<span class="muted" title="${err}">오류</span>`:manualInput || fmt(price)}</td>
      <td>${fmt(value,0)}</td>
      <td class="${chgClass(pl)}">${fmt(pl,0)}</td>
      <td class="${chgClass(pl)}">${pct(plPct)}</td>
      <td><button class="remove" onclick="removePortfolio(${i})">✕</button></td>`;
  }

  const usPl = totalValueUSD-totalCostUSD, usPlPct = totalCostUSD? usPl/totalCostUSD*100:0;
  const krPl = totalValueKRW-totalCostKRW, krPlPct = totalCostKRW? krPl/totalCostKRW*100:0;
  document.getElementById("portfolioSubUS").textContent = totalCostUSD ? `${pct(usPlPct)}` : "-";
  document.getElementById("portfolioSubKR").textContent = totalCostKRW ? `${pct(krPlPct)}` : "-";

  updateGrandTotal(totalValueUSD, totalCostUSD, totalValueKRW, totalCostKRW);
}
function updateGrandTotal(totalValueUSD, totalCostUSD, totalValueKRW, totalCostKRW){
  const box = document.getElementById("grandTotalBox");
  const combinedValueKRW = totalValueKRW + (usdToKrw(totalValueUSD) ?? 0);
  const combinedCostKRW = totalCostKRW + (usdToKrw(totalCostUSD) ?? 0);
  const combinedPL = combinedValueKRW - combinedCostKRW;
  const combinedPLPct = combinedCostKRW ? combinedPL/combinedCostKRW*100 : 0;
  const combinedValueUSD = fxRate ? combinedValueKRW/fxRate : null;
  box.innerHTML = `
    <div class="grand-item"><div class="label">총 평가금액 (KRW 환산)</div><div class="val">${fxRate?fmt(combinedValueKRW,0)+"원":"환율 필요"}</div></div>
    <div class="grand-item"><div class="label">총 평가금액 (USD 환산)</div><div class="val">${fxRate?"$"+fmt(combinedValueUSD,0):"환율 필요"}</div></div>
    <div class="grand-item"><div class="label">총 손익 (KRW)</div><div class="val ${chgClass(combinedPL)}">${fxRate?fmt(combinedPL,0)+"원":"-"}</div></div>
    <div class="grand-item"><div class="label">총 수익률</div><div class="val ${chgClass(combinedPL)}">${fxRate?pct(combinedPLPct):"-"}</div></div>`;
}
function removePortfolio(i){ portfolio.splice(i,1); savePortfolio(); renderPortfolio(); }
function updateManualPrice(i,v){ portfolio[i].manualPrice = parseFloat(v)||0; savePortfolio(); renderPortfolio(); }
function applyAutoPrice(i, price){ portfolio[i].manualPrice = price; savePortfolio(); renderPortfolio(); }

async function renderWatch(fresh){
  const bodyUS = document.getElementById("watchBodyUS");
  const bodyKR = document.getElementById("watchBodyKR");
  const rowsUS = watch.map((w,i)=>({w,i})).filter(x=>x.w.market==="US");
  const rowsKR = watch.map((w,i)=>({w,i})).filter(x=>x.w.market==="KR");

  bodyUS.innerHTML = rowsUS.length ? rowsUS.map(({w,i})=>`<tr id="wrow-${i}"><td>${w.ticker}${w.name?`<br><span class="muted" style="font-size:11px;">${w.name}</span>`:""}</td><td colspan="3"><span class="spinner"></span></td><td><button class="remove" onclick="removeWatch(${i})">✕</button></td></tr>`).join("") : `<tr><td colspan="5" class="muted">관심 종목이 없습니다.</td></tr>`;
  bodyKR.innerHTML = rowsKR.length ? rowsKR.map(({w,i})=>{
    const auto = AUTO_DATA.krPrices[w.ticker];
    return `<tr id="wrow-${i}"><td>${w.ticker}${w.name?`<br><span class="muted" style="font-size:11px;">${w.name}</span>`:""}</td>
      <td class="muted">${auto ? `${fmt(auto.price,0)}원 (${auto.date})` : "예약 작업 대기중"}</td>
      <td><button class="remove" onclick="removeWatch(${i})">✕</button></td></tr>`;
  }).join("") : `<tr><td colspan="3" class="muted">관심 종목이 없습니다.</td></tr>`;

  for(const {w,i} of rowsUS){
    const row = document.getElementById(`wrow-${i}`);
    if(!row) continue;
    try{
      const q = await getQuote(w.ticker, fresh);
      row.innerHTML = `<td><a href="#" onclick="openChart('${w.ticker}');return false;">${w.ticker}</a></td>
        <td>$${fmt(q.price)}</td>
        <td class="${chgClass(q.change)}">${arrow(q.change)} ${fmt(Math.abs(q.change))}</td>
        <td class="${chgClass(q.changePct)}">${pct(q.changePct)}</td>
        <td><button class="remove" onclick="removeWatch(${i})">✕</button></td>`;
    }catch(e){
      row.innerHTML = `<td>${w.ticker}</td><td colspan="3" class="muted" title="${e.message}">${e.message}</td><td><button class="remove" onclick="removeWatch(${i})">✕</button></td>`;
    }
  }
}
function removeWatch(i){ watch.splice(i,1); saveWatch(); renderWatch(); }

document.getElementById("pAddBtnUS").onclick = ()=>{
  const ticker = document.getElementById("pTickerUS").value.trim().toUpperCase();
  const qty = parseFloat(document.getElementById("pQtyUS").value)||0;
  const cost = parseFloat(document.getElementById("pCostUS").value)||0;
  if(!ticker||!qty) return;
  portfolio.push({ticker, market:"US", qty, cost});
  savePortfolio(); renderPortfolio();
  document.getElementById("pTickerUS").value=""; document.getElementById("pQtyUS").value=""; document.getElementById("pCostUS").value="";
};
document.getElementById("pAddBtnKR").onclick = ()=>{
  const ticker = document.getElementById("pTickerKR").value.trim();
  const qty = parseFloat(document.getElementById("pQtyKR").value)||0;
  const cost = parseFloat(document.getElementById("pCostKR").value)||0;
  if(!ticker||!qty) return;
  portfolio.push({ticker, market:"KR", qty, cost, manualPrice:cost});
  savePortfolio(); renderPortfolio();
  document.getElementById("pTickerKR").value=""; document.getElementById("pQtyKR").value=""; document.getElementById("pCostKR").value="";
};
document.getElementById("wAddBtnUS").onclick = ()=>{
  const ticker = document.getElementById("wTickerUS").value.trim().toUpperCase();
  if(!ticker) return;
  watch.push({ticker, market:"US"});
  saveWatch(); renderWatch();
  document.getElementById("wTickerUS").value="";
};
document.getElementById("wAddBtnKR").onclick = ()=>{
  const ticker = document.getElementById("wTickerKR").value.trim();
  if(!ticker) return;
  watch.push({ticker, market:"KR"});
  saveWatch(); renderWatch();
  document.getElementById("wTickerKR").value="";
};

// 차트 모달
let chartInstance=null;
async function openChart(ticker){
  document.getElementById("chartTitle").textContent = ticker + " — 최근 100 거래일";
  document.getElementById("chartModalBg").classList.add("show");
  try{
    const d = await callAV("TIME_SERIES_DAILY", {symbol:ticker, outputsize:"compact", datatype:"json"}, true);
    const series = d["Time Series (Daily)"];
    const dates = Object.keys(series).sort();
    const closes = dates.map(dt=>parseFloat(series[dt]["4. close"]));
    const ctx = document.getElementById("chartCanvas").getContext("2d");
    if(chartInstance) chartInstance.destroy();
    chartInstance = new Chart(ctx, {
      type:"line",
      data:{labels:dates, datasets:[{label:ticker+" 종가", data:closes, borderColor:"#4338ca", backgroundColor:"rgba(67,56,202,.08)", fill:true, tension:.15, pointRadius:0}]},
      options:{responsive:true, maintainAspectRatio:false, scales:{x:{ticks:{maxTicksLimit:8}}}}
    });
  }catch(e){
    document.getElementById("chartCanvas").parentElement.insertAdjacentHTML("beforeend", `<div class="hint warn">차트 로드 실패: ${e.message}</div>`);
  }
}
document.getElementById("chartCloseBtn").onclick = ()=> document.getElementById("chartModalBg").classList.remove("show");

// ── 실적 발표 캘린더 (미국): 보유·관심 종목 + 나스닥·다우 대표 대형주 큐레이션 ──
const CURATED_EARNINGS_US = ["NVDA","MSFT","JPM","V","JNJ","UNH","AMZN","TSLA","XOM","BA","AAPL","GOOGL"];
async function loadEarningsUS(){
  const el = document.getElementById("earningsListUS");
  el.innerHTML = `<span class="spinner"></span> 불러오는 중...`;
  const held = [...portfolio, ...watch].filter(x=>x.market==="US").map(x=>x.ticker);
  const symbols = [...new Set([...CURATED_EARNINGS_US, ...held])];
  let items = [], failCount = 0;
  for(const s of symbols){
    try{
      const d = await callAV("EARNINGS_CALENDAR", {symbol:s, horizon:"3month"}, true);
      const rows = csvToObjects(d.result || "");
      items.push(...rows);
    }catch(e){ failCount++; }
    await sleep(180); // 분당 호출 한도 보호
  }
  items.sort((a,b)=> (a.reportDate||"").localeCompare(b.reportDate||""));
  if(!items.length){
    el.innerHTML = `<span class="muted">예정된 실적 발표가 없거나 조회에 실패했습니다.${failCount?` (${failCount}개 종목 실패 — API 한도 가능성)`:""}</span>`;
    return;
  }
  el.innerHTML = items.map(it=>`<div class="cal-item"><span>${it.symbol} <span class="muted">${it.name||""}</span></span><span>${it.reportDate} <span class="muted">(${it.timeOfTheDay||""})</span></span></div>`).join("")
    + (failCount ? `<div class="hint" style="margin-top:6px;">${failCount}개 종목은 조회 실패(API 한도일 수 있음) — "새로고침"으로 재시도해보세요.</div>` : "");
}
document.getElementById("earningsBtnUS").onclick = loadEarningsUS;

// 실적 발표 캘린더 (한국): AUTO_DATA 기반
function renderEarningsKR(){
  const el = document.getElementById("earningsListKR");
  if(!AUTO_DATA.krEarnings || !AUTO_DATA.krEarnings.length){
    el.innerHTML = `예약 작업이 갱신하는 항목입니다. 아직 데이터가 없습니다.`;
    return;
  }
  el.innerHTML = AUTO_DATA.krEarnings.map(it=>`<div class="cal-item"><span>${it.symbol} <span class="muted">${it.name||""}</span></span><span>${it.date} <span class="muted">${it.time||""}</span></span></div>`).join("");
}

// ── 뉴스 (거시 / 산업동향 / 실적 / M&A 4대 카테고리, 추가 API 호출 없이 Alpha Vantage가 기사마다 붙여주는 topics·ticker_sentiment를 재분류) ──
const NEWS_GROUPS = [
  {key:"macro",    label:"거시"},
  {key:"industry", label:"산업동향"},
  {key:"earnings", label:"실적"},
  {key:"ma",       label:"M&A·기업이벤트"},
];
const TOPIC_META = [
  {key:"economy_macro", group:"macro",    label:"경제지표·성장",     test:t=>/macro/.test(t)},
  {key:"monetary",      group:"macro",    label:"통화정책·금리",     test:t=>/monetary/.test(t)},
  {key:"fiscal",        group:"macro",    label:"재정정책",          test:t=>/fiscal/.test(t)},
  {key:"fin_markets",   group:"macro",    label:"금융시장 전반",     test:t=>/financial market/.test(t)},
  {key:"ai",            group:"industry", label:"AI"},
  {key:"tech",          group:"industry", label:"기술·IT",           test:t=>/technology/.test(t)},
  {key:"energy",        group:"industry", label:"에너지·원자재",     test:t=>/energy|transportation/.test(t)},
  {key:"manufacturing", group:"industry", label:"제조업",            test:t=>/manufactur/.test(t)},
  {key:"lifesci",       group:"industry", label:"헬스케어·바이오",   test:t=>/life scien/.test(t)},
  {key:"retail",        group:"industry", label:"유통·소비재",       test:t=>/retail|wholesale/.test(t)},
  {key:"realestate",    group:"industry", label:"부동산",            test:t=>/real estate/.test(t)},
  {key:"finance",       group:"industry", label:"금융업",            test:t=>/finance/.test(t)},
  {key:"blockchain",    group:"industry", label:"블록체인·암호화폐", test:t=>/blockchain|crypto/.test(t)},
  {key:"etc",           group:"industry", label:"기타",              test:t=>true},
  {key:"mine",          group:"earnings", label:"보유·관심종목"},
  {key:"other",         group:"earnings", label:"기타 대형주"},
  {key:"ma",            group:"ma",       label:"인수합병",          test:t=>/merger|acquisition/.test(t)},
  {key:"ipo",           group:"ma",       label:"신규상장(IPO)",     test:t=>/\bipo\b/.test(t)},
];
const AI_KEYWORDS = /\b(ai|artificial intelligence|generative ai|genai|machine learning|neural network|large language model|llm|chatgpt|openai|copilot|nvidia)\b|data ?center/i;
function primaryTopic(n){
  const topics = n.topics || [];
  if(!topics.length) return "";
  const top = topics.reduce((a,b)=> parseFloat(b.relevance_score||0) > parseFloat(a.relevance_score||0) ? b : a, topics[0]);
  return (top.topic || "").toLowerCase();
}
function classifyArticle(n, myTickers){
  const raw = primaryTopic(n);
  if(/macro/.test(raw)) return "economy_macro";
  if(/monetary/.test(raw)) return "monetary";
  if(/fiscal/.test(raw)) return "fiscal";
  if(/financial market/.test(raw)) return "fin_markets";
  if(/\bipo\b/.test(raw)) return "ipo";
  if(/merger|acquisition/.test(raw)) return "ma";
  if(/earning/.test(raw)){
    const tks = (n.ticker_sentiment||[]).map(t=>t.ticker);
    return tks.some(t=>myTickers.has(t)) ? "mine" : "other";
  }
  // 산업동향 범주 — AI 관련 키워드가 제목/요약에 있으면 최우선으로 AI 블록에 배정
  const text = `${n.title||""} ${n.summary||""}`;
  if(AI_KEYWORDS.test(text)) return "ai";
  const m = TOPIC_META.find(t => t.group==="industry" && t.key!=="etc" && t.key!=="ai" && t.test && t.test(raw));
  return m ? m.key : "etc";
}
function newsItemHtml(n){
  const s = n.overall_sentiment_label || "";
  const cls = /Bullish/i.test(s) ? "pos" : /Bearish/i.test(s) ? "neg" : "neu";
  const tickers = (n.ticker_sentiment||[]).slice(0,3).map(t=>`<span class="tickerchip">${t.ticker}</span>`).join("");
  return `<div class="newsitem"><a href="${n.url}" target="_blank" rel="noopener">${n.title}</a>${tickers}
    <div class="meta">${n.source||""} · ${(n.time_published||"").slice(0,4)}-${(n.time_published||"").slice(4,6)}-${(n.time_published||"").slice(6,8)} <span class="sent ${cls}">${s}</span></div></div>`;
}
document.getElementById("newsBtn").onclick = async ()=>{
  const el = document.getElementById("newsList");
  el.innerHTML = `<span class="spinner"></span> 불러오는 중...`;
  const symbols = [...new Set([...portfolio, ...watch].filter(x=>x.market==="US").map(x=>x.ticker))].slice(0,10);
  try{
    const d = await callAV("NEWS_SENTIMENT", {tickers: symbols.join(","), limit: 50, sort:"LATEST"}, true);
    const feed = d.feed || [];
    if(!feed.length){ el.innerHTML = `<span class="muted">뉴스가 없습니다.</span>`; return; }
    const myTickers = new Set(symbols);
    const buckets = {};
    feed.forEach(n=>{ const k = classifyArticle(n, myTickers); (buckets[k] = buckets[k]||[]).push(n); });
    let html = "";
    for(const grp of NEWS_GROUPS){
      const cats = TOPIC_META.filter(t=>t.group===grp.key && buckets[t.key] && buckets[t.key].length);
      if(!cats.length) continue;
      html += `<div class="newsgrouphead">${grp.label}</div>`;
      cats.forEach((c,idx)=>{
        const arts = buckets[c.key];
        html += `<details class="newscat" ${idx===0 && grp.key==="macro" ? "open":""}>
          <summary>${c.label} <span class="cnt">(${arts.length})</span></summary>
          ${arts.map(newsItemHtml).join("")}
        </details>`;
      });
    }
    el.innerHTML = html || `<span class="muted">분류할 뉴스가 없습니다.</span>`;
  }catch(e){
    el.innerHTML = `<span class="hint warn">뉴스 로드 실패: ${e.message}</span>`;
  }
};

// ── 섹터별 재무 지표 (GICS 기반 하위 카테고리) ──
const SECTOR_GROUPS = [
  {sector:"기술", subs:[
    {sym:"NVDA", label:"반도체"},
    {sym:"AVGO", label:"네트워크"},
    {sym:"MSFT", label:"소프트웨어"},
    {sym:"VRT",  label:"데이터센터"},
  ]},
  {sector:"에너지·유틸리티", subs:[
    {sym:"XOM", label:"석유가스"},
    {sym:"CEG", label:"원자력"},
    {sym:"NEE", label:"신재생"},
    {sym:"VST", label:"전력인프라"},
  ]},
  {sector:"소재", subs:[
    {sym:"LIN", label:"산업용가스"},
    {sym:"FCX", label:"핵심광물"},
    {sym:"DOW", label:"기초화학"},
    {sym:"NEM", label:"귀금속"},
  ]},
  {sector:"금융", subs:[
    {sym:"JPM", label:"대형은행"},
    {sym:"V",   label:"결제카드"},
    {sym:"BLK", label:"자산운용"},
    {sym:"PGR", label:"보험"},
  ]},
  {sector:"헬스케어", subs:[
    {sym:"LLY",  label:"제약"},
    {sym:"AMGN", label:"바이오텍"},
    {sym:"UNH",  label:"헬스보험"},
    {sym:"ISRG", label:"의료기기"},
  ]},
  {sector:"소비재", subs:[
    {sym:"AMZN", label:"이커머스"},
    {sym:"TSLA", label:"자동차"},
    {sym:"PG",   label:"생활용품"},
    {sym:"KO",   label:"음료"},
  ]},
  {sector:"산업재", subs:[
    {sym:"BA",  label:"항공방산"},
    {sym:"CAT", label:"중장비"},
    {sym:"UNP", label:"철도물류"},
  ]},
  {sector:"통신서비스", subs:[
    {sym:"GOOGL", label:"검색광고"},
    {sym:"META",  label:"소셜미디어"},
  ]},
];
function renderOvSkeleton(){
  document.getElementById("ovCards").innerHTML = SECTOR_GROUPS.map(g=>`
    <div class="sector-block">
      <div class="sector-title">${g.sector}</div>
      <div class="grid" style="grid-template-columns:repeat(2,1fr);">
        ${g.subs.map(s=>`<div class="ov-card" id="ov-${s.sym}">
          <div class="sym">${s.sym}</div><div class="sec">${s.label}</div>
          <button class="small" style="margin-top:8px;" onclick="loadOverview('${s.sym}')">불러오기</button>
        </div>`).join("")}
      </div>
    </div>`).join("");
}
async function loadOverview(sym){
  const card = document.getElementById(`ov-${sym}`);
  card.innerHTML = `<div class="sym">${sym}</div><span class="spinner"></span>`;
  try{
    const d = await callAV("COMPANY_OVERVIEW", {symbol:sym}, true);
    card.innerHTML = `<div class="sym">${d.Name||sym} (${sym})</div><div class="sec">${d.Sector||""} · ${d.Industry||""}</div>
      <div class="ov-grid">
        <div><span>시가총액</span><br>$${fmt((d.MarketCapitalization||0)/1e8/100,1)}억</div>
        <div><span>PER</span><br>${d.PERatio||"-"}</div>
        <div><span>배당수익률</span><br>${d.DividendYield ? (parseFloat(d.DividendYield)*100).toFixed(2)+"%" : "-"}</div>
        <div><span>EPS</span><br>${d.EPS||"-"}</div>
        <div><span>52주 최고</span><br>$${d["52WeekHigh"]||"-"}</div>
        <div><span>52주 최저</span><br>$${d["52WeekLow"]||"-"}</div>
      </div>`;
  }catch(e){
    card.innerHTML = `<div class="sym">${sym}</div><div class="hint warn">로드 실패: ${e.message}</div>`;
  }
}
document.getElementById("ovLoadAllBtn").onclick = async ()=>{
  const syms = SECTOR_GROUPS.flatMap(g=>g.subs.map(s=>s.sym));
  for(const sym of syms){ await loadOverview(sym); await sleep(180); }
};

// ── 한국 섹터별 재무 지표 — 미국 SECTOR_GROUPS와 동일한 8개 대섹터 구조를 한국 대표주로 미러링.
//    Alpha Vantage가 한국 종목을 지원하지 않아 실시간 버튼 대신 AUTO_DATA.krFundamentals(예약 작업이 pykrx로 매일 수집)를 표시 ──
const KR_SECTOR_GROUPS = [
  {sector:"기술", subs:[
    {sym:"005930", label:"반도체",     name:"삼성전자"},
    {sym:"042700", label:"반도체장비", name:"한미반도체"},
    {sym:"035420", label:"플랫폼",     name:"NAVER"},
    {sym:"018260", label:"IT서비스",   name:"삼성에스디에스"},
  ]},
  {sector:"에너지·유틸리티", subs:[
    {sym:"015760", label:"전력",   name:"한국전력"},
    {sym:"010060", label:"신재생", name:"OCI홀딩스"},
    {sym:"010950", label:"정유",   name:"S-Oil"},
    {sym:"036460", label:"가스",   name:"한국가스공사"},
  ]},
  {sector:"소재", subs:[
    {sym:"247540", label:"2차전지소재", name:"에코프로비엠"},
    {sym:"051910", label:"기초화학",    name:"LG화학"},
    {sym:"005490", label:"철강",        name:"POSCO홀딩스"},
    {sym:"011170", label:"석유화학",    name:"롯데케미칼"},
  ]},
  {sector:"금융", subs:[
    {sym:"055550", label:"은행지주", name:"신한지주"},
    {sym:"006800", label:"증권",     name:"미래에셋증권"},
    {sym:"000810", label:"손해보험", name:"삼성화재"},
    {sym:"029780", label:"카드",     name:"삼성카드"},
  ]},
  {sector:"헬스케어", subs:[
    {sym:"207940", label:"바이오의약품", name:"삼성바이오로직스"},
    {sym:"068270", label:"바이오시밀러", name:"셀트리온"},
    {sym:"000100", label:"제약",         name:"유한양행"},
    {sym:"048260", label:"의료기기",     name:"오스템임플란트"},
  ]},
  {sector:"소비재", subs:[
    {sym:"005380", label:"자동차",  name:"현대차"},
    {sym:"004170", label:"유통",    name:"신세계"},
    {sym:"090430", label:"화장품",  name:"아모레퍼시픽"},
    {sym:"352820", label:"엔터",    name:"하이브"},
  ]},
  {sector:"산업재", subs:[
    {sym:"009540", label:"조선",  name:"HD한국조선해양"},
    {sym:"012450", label:"방산",  name:"한화에어로스페이스"},
    {sym:"000720", label:"건설",  name:"현대건설"},
  ]},
  {sector:"통신서비스", subs:[
    {sym:"017670", label:"통신",   name:"SK텔레콤"},
    {sym:"035720", label:"메신저", name:"카카오"},
  ]},
];
function renderKrSectors(){
  const updEl = document.getElementById("krSectorUpdated");
  const f = AUTO_DATA.krFundamentals || {};
  const hasAny = Object.keys(f).length > 0;
  if(hasAny && f.__updatedAt) updEl.textContent = "· 갱신: " + f.__updatedAt;
  document.getElementById("krOvCards").innerHTML = KR_SECTOR_GROUPS.map(g=>`
    <div class="sector-block">
      <div class="sector-title">${g.sector}</div>
      <div class="grid" style="grid-template-columns:repeat(2,1fr);">
        ${g.subs.map(s=>{
          const d = f[s.sym];
          if(!d) return `<div class="ov-card"><div class="sym">${s.name}</div><div class="sec">${s.label}</div><div class="hint" style="margin-top:6px;">예약 작업 대기중</div></div>`;
          return `<div class="ov-card">
            <div class="sym">${s.name} (${s.sym})</div><div class="sec">${s.label}</div>
            <div class="ov-grid">
              <div><span>시가총액</span><br>${d.marketCapEok?fmt(d.marketCapEok,0)+"억":"-"}</div>
              <div><span>PER</span><br>${d.per??"-"}</div>
              <div><span>배당수익률</span><br>${d.div!=null?d.div+"%":"-"}</div>
              <div><span>PBR</span><br>${d.pbr??"-"}</div>
            </div>`;
        }).join("")}
      </div>
    </div>`).join("");
}

// 한국 관련 뉴스 (AUTO_DATA 기반, 예약 작업이 네이버 증권에서 수집 — 단순 리스트, 미국처럼 4대 분류는 하지 않음)
function renderKrNews(){
  const el = document.getElementById("krNewsList");
  if(!AUTO_DATA.krNews || !AUTO_DATA.krNews.length){
    el.innerHTML = `예약 작업이 갱신하는 항목입니다. 아직 데이터가 없습니다.`;
    return;
  }
  el.innerHTML = AUTO_DATA.krNews.map(n=>`<div class="newsitem"><a href="${n.url}" target="_blank" rel="noopener">${n.title}</a>${n.ticker?`<span class="tickerchip">${n.ticker}</span>`:""}
    <div class="meta">${n.source||""} · ${n.date||""}</div></div>`).join("");
}

// 매크로 캘린더 (AUTO_DATA 기반, 예약 작업이 갱신)
function renderMacro(){
  const el = document.getElementById("macroList");
  const updEl = document.getElementById("macroUpdated");
  if(AUTO_DATA.updatedAt) updEl.textContent = "· 갱신: " + AUTO_DATA.updatedAt;
  if(!AUTO_DATA.macroEvents || !AUTO_DATA.macroEvents.length){
    el.className = "hint warn";
    el.innerHTML = `investing.com 경제 캘린더 기준. 매일 평일 오전 7시(KST) 예약 작업이 갱신합니다. 아직 첫 실행 전이라면 잠시 후 다시 확인해주세요.`;
    return;
  }
  el.className = "";
  const impTag = imp => `<span class="tag imp-${imp||'low'}">${imp==='high'?'중요':imp==='medium'?'보통':'낮음'}</span>`;
  el.innerHTML = AUTO_DATA.macroEvents.map(ev=>`<div class="cal-item">
      <span>${impTag(ev.importance)} [${ev.country||""}] ${ev.event}</span>
      <span class="muted">${ev.date} ${ev.time||""}${ev.actual?` · 실제 ${ev.actual}`:""}${ev.forecast?` · 예상 ${ev.forecast}`:""}</span>
    </div>`).join("");
}

// 시장 심리 · 폭 · 밸류에이션 (AUTO_DATA 기반, 예약 작업이 yfinance 등으로 계산해서 채움)
function renderRiskBox(){
  const el = document.getElementById("riskBox");
  const upd = document.getElementById("riskUpdated");
  const {fearGreed, breadth, indexPE} = AUTO_DATA;
  if(!fearGreed && !breadth && !indexPE){
    el.className = "hint warn";
    el.innerHTML = `공포탐욕지수·시장 폭(200일선 상회율 등)·지수 선행/후행 PER은 대량의 과거 시세가 필요해 Alpha Vantage 무료 한도로는 실시간 계산이 어렵습니다. 매일 예약 작업이 별도 소스(yfinance 등)로 계산해서 채워줍니다. 아직 첫 실행 전이라면 잠시 후 다시 확인해주세요.`;
    return;
  }
  el.className = "";
  if(AUTO_DATA.updatedAt) upd.textContent = "· 갱신: " + AUTO_DATA.updatedAt;
  let html = "";
  if(fearGreed){
    html += `<div class="sector-block"><div class="sector-title">공포·탐욕 지수 (CNN)</div>
      <div class="cal-item"><span>현재</span><span><b>${fearGreed.value}</b> (${fearGreed.label})</span></div>
      <div class="cal-item"><span>어제 / 1주전 / 1달전 / 1년전</span><span class="muted">${fearGreed.prevClose??"-"} / ${fearGreed.prevWeek??"-"} / ${fearGreed.prevMonth??"-"} / ${fearGreed.prevYear??"-"}</span></div>
      <div class="hint">0=극단적 공포, 100=극단적 탐욕. ${fearGreed.date?`기준일 ${fearGreed.date}`:""}</div>
    </div>`;
  }
  if(breadth){
    html += `<div class="sector-block"><div class="sector-title">미국 시장 폭 (${breadth.universeSize||""}개 종목 기준)</div>
      <div class="cal-item"><span>200일선 상회</span><span>${breadth.pctAbove200}%</span></div>
      <div class="cal-item"><span>50일선 상회</span><span>${breadth.pctAbove50}%</span></div>
      <div class="cal-item"><span>오늘 상승/하락</span><span>${breadth.advancers} / ${breadth.decliners}</span></div>
      <div class="cal-item"><span>신고가 − 신저가</span><span>${breadth.newHighs} − ${breadth.newLows} = ${(breadth.newHighs-breadth.newLows)>0?"+":""}${breadth.newHighs-breadth.newLows}</span></div>
      <div class="hint">200일선 상회율이 높고 신고가가 신저가보다 많을수록 상승세가 건강(폭이 넓음)하다고 해석합니다. (S&P100 근사 대신 Finviz 미국 전체 상장종목 기준으로 대체 수집됨 — 네트워크 정책상 yfinance 직접 접근 불가)</div>
    </div>`;
  }
  if(indexPE){
    html += `<div class="sector-block"><div class="sector-title">지수 밸류에이션 (PER)</div>
      <table><thead><tr><th>지수</th><th>후행 PER</th><th>선행 PER</th></tr></thead><tbody>
        <tr><td>S&P500 (SPY)</td><td>${indexPE.spyTrailing??"-"}</td><td>${indexPE.spyForward??"-"}</td></tr>
        <tr><td>NASDAQ100 (QQQ)</td><td>${indexPE.qqqTrailing??"-"}</td><td>${indexPE.qqqForward??"-"}</td></tr>
      </tbody></table>
      <div class="hint">선행 PER은 애널리스트 차기 추정이익 기준. S&P500 장기평균 선행 PER은 대략 16~17.</div>
    </div>`;
  }
  el.innerHTML = html;
}

// 섹터 자금흐름 (Chaikin Money Flow 20일 추정) — GICS 11개 섹터 ETF
const SECTOR_ETFS = [
  {sym:"XLK", label:"기술"}, {sym:"XLF", label:"금융"}, {sym:"XLV", label:"헬스케어"},
  {sym:"XLY", label:"임의소비재"}, {sym:"XLP", label:"필수소비재"}, {sym:"XLE", label:"에너지"},
  {sym:"XLI", label:"산업재"}, {sym:"XLB", label:"소재"}, {sym:"XLRE", label:"부동산"},
  {sym:"XLU", label:"유틸리티"}, {sym:"XLC", label:"커뮤니케이션"},
];
function computeCMF(series, days=20){
  // series: [{date, open, high, low, close, volume}, ...] 최신순 정렬
  const slice = series.slice(0, days);
  let mfvSum = 0, volSum = 0;
  for(const d of slice){
    const range = d.high - d.low;
    const mfm = range === 0 ? 0 : ((d.close - d.low) - (d.high - d.close)) / range;
    mfvSum += mfm * d.volume;
    volSum += d.volume;
  }
  return volSum ? mfvSum / volSum : 0;
}
document.getElementById("sectorFlowBtn").onclick = async ()=>{
  const el = document.getElementById("sectorFlowList");
  el.innerHTML = `<span class="spinner"></span> 불러오는 중... (11개 종목 순차 조회, 20~30초 소요)`;
  const results = [];
  for(const s of SECTOR_ETFS){
    try{
      const d = await callAV("TIME_SERIES_DAILY", {symbol:s.sym, outputsize:"compact", datatype:"json"}, true);
      const ts = d["Time Series (Daily)"];
      const dates = Object.keys(ts).sort().reverse();
      const series = dates.map(dt=>({
        date:dt, open:parseFloat(ts[dt]["1. open"]), high:parseFloat(ts[dt]["2. high"]),
        low:parseFloat(ts[dt]["3. low"]), close:parseFloat(ts[dt]["4. close"]), volume:parseFloat(ts[dt]["5. volume"]),
      }));
      const cmf = computeCMF(series, 20);
      const chgPct = series.length>1 ? (series[0].close/series[1].close - 1)*100 : 0;
      results.push({label:s.label, sym:s.sym, cmf, chgPct, price:series[0].close});
    }catch(e){
      results.push({label:s.label, sym:s.sym, error:true});
    }
    await sleep(180);
  }
  results.sort((a,b)=> (b.cmf||-99) - (a.cmf||-99));
  el.innerHTML = `<table><thead><tr><th>섹터</th><th>가격</th><th>일간</th><th>CMF(20일)</th></tr></thead><tbody>
    ${results.map(r=> r.error
      ? `<tr><td>${r.label} (${r.sym})</td><td colspan="3" class="muted">조회 실패</td></tr>`
      : `<tr><td>${r.label} (${r.sym})</td><td>$${fmt(r.price)}</td><td class="${chgClass(r.chgPct)}">${pct(r.chgPct)}</td><td class="${chgClass(r.cmf)}">${r.cmf>=0?"▲":"▼"} ${r.cmf.toFixed(3)}</td></tr>`
    ).join("")}
  </tbody></table>
  <div class="hint">CMF &gt; 0 = 최근 20거래일 매수세 우위 추정, &lt; 0 = 매도세 우위 추정. 체결 방향이 아닌 종가 위치×거래량 기반 추정치입니다.</div>`;
};

document.getElementById("watchRefreshBtnUS").onclick = ()=>{ renderWatch(true); };
document.getElementById("refreshAllBtn").onclick = async ()=>{
  document.getElementById("lastUpdated").textContent = "새로고침 중...";
  await Promise.all([loadFx(true), loadMarketStatus(true)]);
  await loadIndices(true);
  await renderPortfolio(true);
  await renderWatch(true);
  renderMacro();
  renderEarningsKR();
  renderKrSectors();
  renderKrNews();
  renderRiskBox();
  document.getElementById("lastUpdated").textContent = "마지막 갱신: " + new Date().toLocaleString("ko-KR");
};

(async function init(){
  renderMacro();
  renderEarningsKR();
  renderKrSectors();
  renderKrNews();
  renderRiskBox();
  renderOvSkeleton();
  await Promise.all([loadFx(), loadMarketStatus()]);
  await loadIndices();
  await renderPortfolio();
  await renderWatch();
  generateBriefing();
  document.getElementById("lastUpdated").textContent = "마지막 갱신: " + new Date().toLocaleString("ko-KR");
})();
