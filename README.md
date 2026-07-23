# 재테크 대시보드 (배포용)

Cowork 아티팩트가 아니라 **진짜로 배포되는 웹 서비스**입니다. 서버(FastAPI)가 30분마다 스스로
Yahoo Finance·CNN·구글 뉴스에서 데이터를 직접 가져와 캐시에 저장하고, 브라우저는 그 캐시를
`/api/data`로 읽어오기만 합니다. 그래서 my-investing-board.onrender.com처럼 사람이 버튼을
누르지 않아도 데이터가 계속 갱신됩니다.

GitHub·Render 계정이 없으셔도 됩니다. 아래 순서대로만 따라오시면 됩니다. (전부 무료)

---

## 0단계. 준비물

- 이메일 주소 하나만 있으면 됩니다.
- 소요 시간: 약 15~20분 (대부분 계정 생성/승인 대기 시간)

---

## 1단계. GitHub 계정 만들고 코드 올리기

GitHub는 코드를 저장해두는 곳이고, Render가 여기서 코드를 가져가 실행합니다.

1. https://github.com/signup 접속 → 이메일/비밀번호/사용자명 입력 후 계정 생성
2. 로그인 후 우측 상단 **+** 버튼 → **New repository** 클릭
3. Repository name에 `retech-dashboard` 입력, Public 선택 → **Create repository**
4. 방금 만들어진 빈 저장소 페이지에서 **uploading an existing file** 링크 클릭
5. 이 폴더(`retech-dashboard`) 안의 파일과 폴더를 **전부** 그 화면에 드래그 앤 드롭
   (backend 폴더, frontend 폴더, render.yaml, README.md, .gitignore 모두 포함해서)
6. 페이지 하단 **Commit changes** 버튼 클릭 → 업로드 완료

> 폴더째로 드래그해도 GitHub가 폴더 구조를 그대로 유지해서 올려줍니다.

---

## 2단계. Render 계정 만들고 배포하기

1. https://render.com 접속 → **Get Started** → "Sign up with GitHub"로 가입 (1단계에서 만든 GitHub 계정으로 로그인하면 바로 연동됨)
2. Render 대시보드에서 **New +** → **Web Service** 클릭
3. "Build and deploy from a Git repository" 선택 → 방금 만든 `retech-dashboard` 저장소 선택 → **Connect**
4. 아래 값들을 입력 (render.yaml이 자동으로 채워줄 수도 있습니다. 자동으로 채워지면 그대로 두세요):
   - **Name**: retech-dashboard (원하는 이름으로 바꿔도 됩니다 → 이게 도메인의 일부가 됩니다)
   - **Region**: Singapore (한국에서 제일 가까움)
   - **Branch**: main
   - **Root Directory**: 비워두기
   - **Runtime**: Python 3
   - **Build Command**: `pip install -r backend/requirements.txt`
   - **Start Command**: `uvicorn backend.main:app --host 0.0.0.0 --port $PORT`
   - **Instance Type**: Free
5. **Create Web Service** 클릭 → 3~5분 정도 빌드/배포 로그가 흐르는 걸 기다리면 끝

배포가 끝나면 화면 상단에 `https://retech-dashboard-xxxx.onrender.com` 같은 주소가 생깁니다.
그 주소로 들어가면 바로 대시보드가 보입니다. (첫 로딩 시 서버가 시세를 처음 수집하는 중이라 30초~1분 정도는 "첫 데이터 수집 중…" 상태가 뜰 수 있어요.)

---

## 3단계. 계속 최신 상태로 유지하기 (중요, 필수 아님)

Render **무료** 플랜은 15분 동안 아무도 접속하지 않으면 서버가 잠듭니다(sleep). 잠들면
백그라운드 자동 갱신(30분 주기)도 같이 멈춥니다. 다음에 누가 접속하면 다시 깨어나긴 하는데
30초~1분 정도 걸려요.

my-investing-board.onrender.com처럼 24시간 계속 살아있게 하고 싶다면, 무료 "핑(ping)" 서비스로
5~10분마다 `/api/refresh` 주소를 대신 호출해주게 하면 됩니다. 이렇게 하면 서버도 안 잠들고
데이터도 그 주기로 계속 최신화됩니다.

1. https://uptimerobot.com 무료 가입
2. **Add New Monitor** → Monitor Type: HTTP(s)
3. URL에 `https://당신의주소.onrender.com/api/refresh` 입력
4. Monitoring Interval: 5분 (무료 플랜 최소 단위)
5. 저장

이러면 완전히 무료로, 사람이 없어도 5분마다 서버가 스스로 깨어나서 데이터를 다시 긁어옵니다.

(참고: 정말 항상 켜져 있고 절대 안 잠드는 서버가 필요하면 Render의 유료 플랜(월 $7~)으로
바꾸는 방법도 있습니다 — 처음에는 위 무료 방법으로 충분합니다.)

---

## 4단계. 나만의 도메인(.com) 연결하기 (선택)

Render가 주는 `onrender.com` 주소로도 충분히 쓸 수 있지만, 진짜 `.com` 주소를 쓰고 싶다면:

1. 가비아, Namecheap, Cloudflare Registrar 등에서 원하는 도메인 구매 (연 1만~2만원대)
2. Render 대시보드 → 서비스 선택 → **Settings** → **Custom Domain** → 구매한 도메인 입력
3. Render가 알려주는 CNAME 값을 도메인 구매처의 DNS 설정에 등록
4. 보통 몇 분~몇 시간 내로 연결 완료

---

## 이 프로젝트가 하는 일

- **미국 시장 지수** (SPY/QQQ/DIA/IWM)
- **시장 심리·폭·밸류에이션**: CNN 공포탐욕지수, 미국 대형주 100종목 기준 시장 폭(200일선 상회율 등), SPY/QQQ PER
- **보유·관심 종목** (미국 + 한국, 브라우저에 저장, 종목 자유 추가/삭제)
- **재무 지표**: PER, PBR, 배당수익률, 시가총액
- **관련 뉴스**: 구글 뉴스 RSS 기반

한국 종목은 야후 파이낸스의 `.KS`(코스피)/`.KQ`(코스닥) 티커로 조회합니다 (예: 삼성전자 = `005930.KS`).

## 한계 / 다음에 개선하면 좋을 것

- 매크로 경제 캘린더는 이번 버전에 포함하지 않았습니다 (안정적인 무료 소스를 찾으면 추가 가능)
- 무료 yfinance 데이터는 실시간이 아니라 몇 분 지연될 수 있습니다
- 코드를 수정하고 싶으면 GitHub 저장소의 파일을 직접 웹에서 편집(연필 아이콘)하거나,
  로컬에 `git clone` 받아서 수정 후 `git push`하면 Render가 자동으로 재배포합니다.
