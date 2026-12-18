# 김종민 자기소개 포트폴리오

> 순수 **HTML · CSS · JavaScript**만으로 만든 반응형 자기소개 웹페이지입니다.
> 핵심은 예쁜 화면보다 **"사용자 이벤트 → 상태 변경 → 화면 업데이트"** 흐름을 이해하는 것입니다.
>
> 📊 동작 원리를 **흐름도 그림**으로 보고 싶다면 → [README_흐름도.md](README_흐름도.md)

| 항목 | 내용 |
|---|---|
| 미션 | 코디세이 정규과정 1-1 · 나를 소개하는 웹페이지 처음부터 만들기 |
| 사용 기술 | HTML5, CSS3, JavaScript(ES6+), GitHub REST API |
| 외부 라이브러리 | 없음 (React·jQuery·Bootstrap 등 사용 안 함) |
| 배포 URL | `https://[GitHub아이디].github.io/[저장소이름]/` ← 배포 후 기입 |
| GitHub 저장소 | `https://github.com/[GitHub아이디]/[저장소이름]` ← 배포 후 기입 |

---

## 1. 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](screenshots/desktop.png) | ![모바일 화면](screenshots/mobile.png) | ![다크 모드 화면](screenshots/dark.png) |

---

## 2. 한눈에 보는 구조

### 2-1. 폴더 구조

| 경로 | 역할 | 건축으로 비유하면 |
|---|---|---|
| `index.html` | 페이지의 뼈대와 내용 | 설계 도면 (방 배치) |
| `css/style.css` | 색·글꼴·배치·반응형 | 마감 사양서 (도장·타일) |
| `js/main.js` | 클릭·스크롤·API 등 동작 | 전기·설비 제어반 |
| `images/profile.svg` | 프로필 그림 (임시) | 자재 창고 |
| `screenshots/` | 제출용 캡처 | 준공 사진 |

### 2-2. 세 파일이 함께 일하는 순서

1. 브라우저가 `index.html`을 읽습니다.
2. `<link>` 태그로 `style.css`를 적용해 화면을 그립니다.
3. `<script defer>` 덕분에 HTML을 다 읽은 뒤 `main.js`를 실행합니다.
4. `main.js`가 이벤트를 연결하고 GitHub API를 호출합니다.
5. 이후 사용자 행동에 따라 화면이 바뀝니다.

### 2-3. 페이지 섹션 (위에서 아래 순서)

| 섹션 | 태그 | 내용 | 위치 |
|---|---|---|---|
| 머리말 + 메뉴 | `<header>` `<nav>` | 로고, 메뉴, 햄버거, 다크모드 버튼 | `index.html` 16~33행 |
| Hero | `<section id="hero">` | 인사말, CTA 버튼 2개 | 37~45행 |
| About | `<section id="about">` | 자기소개, 프로필 이미지 | 48~54행 |
| Skills | `<section id="skills">` | 기술 목록 | 57~67행 |
| Projects | `<section id="projects">` | GitHub 저장소 카드 | 70~76행 |
| Contact | `<section id="contact">` | 문의 폼 | 79~99행 |
| Footer | `<footer>` | 저작권, GitHub 링크 | 103~106행 |

---

## 3. 실행 방법

1. VS Code에서 `portfolio` 폴더를 엽니다. (`파일 → 폴더 열기`)
2. 확장 프로그램에서 **Live Server**를 설치합니다.
3. `index.html`에서 마우스 오른쪽 → **Open with Live Server**
4. 브라우저가 열리고, 파일을 저장할 때마다 화면이 자동 새로고침됩니다.
5. 본인 저장소를 보려면 `js/main.js` **8행**의 `'octocat'`(GitHub 예시 계정)을 본인 아이디로 바꿉니다.

---

## 4. 미션에서 정한 기준값

미션이 "자유롭게 바꿔도 되지만 README에 적으라"고 한 값입니다. 모두 `js/main.js` 맨 위에 모아 두었습니다.

| 기능 | 기준값 | 위치 |
|---|---|---|
| 맨 위로 버튼이 나타나는 스크롤 거리 | **300px** | `js/main.js` 9행 `SCROLL_TOP_LIMIT` |
| 메뉴 배경색이 바뀌는 스크롤 거리 | **60px** | `js/main.js` 10행 `NAV_COLOR_LIMIT` |
| 스크롤 애니메이션 시작 비율 (threshold) | **0.2** (섹션이 20% 보이면) | `js/main.js` 11행 `OBSERVER_THRESHOLD` |
| 반응형 브레이크포인트 | **768px**(태블릿), **1024px**(데스크톱) | `css/style.css` 369행, 393행 |

---

## 5. 학습 목표별 설명

### 5-1. 시맨틱 태그를 왜 쓰나요?

**한 줄 답:** 태그 이름만 보고도 "여기가 무슨 공간인지" 알 수 있게 하려고요.

- `div`만 쓰면 도면에 방 이름 없이 "공간1, 공간2"라고 적은 것과 같습니다.
- `<header>`(현관), `<nav>`(안내판), `<main>`(본채), `<section>`(각 방), `<article>`(독립된 카드), `<footer>`(뒷마당)처럼 **이름이 붙은 방**을 쓰면 사람, 검색엔진, 화면낭독기 모두 구조를 이해합니다.
- **내 설계 기준:** "방문자가 읽는 순서"대로 방을 놓았습니다. 누구인지(Hero) → 어떤 사람인지(About) → 무엇을 할 줄 아는지(Skills) → 무엇을 만들었는지(Projects) → 연락(Contact).

| 적용 | 위치 |
|---|---|
| `<header>` `<nav>` | `index.html` 16, 17행 |
| `<main>` | 35행 |
| `<section>` 6개 | 37, 48, 57, 70, 79행 |
| `<article>` (프로젝트 카드) | `js/main.js` 126행 (JS가 만들어 넣음) |
| `<footer>` | 103행 |
| 모든 이미지에 `alt` | 51행 |
| `<label for>` ↔ `<input id>` 연결 | 84, 88, 92행 |

### 5-2. Flexbox와 Grid는 언제 쓰나요?

**한 줄 답:** 한 줄로 늘어놓을 땐 Flexbox, 바둑판처럼 칸을 나눌 땐 Grid.

| 구분 | Flexbox | Grid |
|---|---|---|
| 방향 | **1차원** (가로 한 줄 또는 세로 한 줄) | **2차원** (가로 × 세로 격자) |
| 비유 | 선반 위에 물건을 한 줄로 놓기 | 주차장 칸 나누기 |
| 이 프로젝트 | 메뉴 바: 로고 왼쪽 ↔ 메뉴 오른쪽 | 프로젝트 카드 목록 |
| 위치 | `css/style.css` 89행 `.nav` | `css/style.css` 227~229행 `.project-grid` |

`grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));`
→ "칸 하나는 최소 250px, 남는 폭은 똑같이 나눠라". 화면이 넓으면 3칸, 좁으면 1칸으로 **알아서** 줄어듭니다. 미디어쿼리를 안 써도 반응형이 됩니다.

### 5-3. querySelector + addEventListener 흐름

**한 줄 답:** 먼저 요소를 "찾아서" 변수에 담고, 그 요소에 "귀"를 달아 두는 것.

| 예시 | 위치 |
|---|---|
| 요소 찾기 `querySelector` / `querySelectorAll` | `js/main.js` 14~24행 |
| 햄버거 클릭 → `classList.toggle('active')` | 30~32행 |
| 메뉴 클릭 → `preventDefault()` → `scrollIntoView` | 38~48행 |
| 스크롤 → 버튼·메뉴 배경 변경 | 54~68행 |

> HTML에 `onclick="..."`을 쓰지 않은 이유: 도면(HTML)과 제어반(JS)을 분리해야 고치기 쉽기 때문입니다.

### 5-4. 화살표 함수 · 구조분해 할당 · map/filter

| 문법 | 쉬운 뜻 | 이 프로젝트에서 | 위치 |
|---|---|---|---|
| 화살표 함수 `() => {}` | `function`을 짧게 쓰는 법 | 이벤트 함수 대부분 | 30, 83, 134행 등 |
| 템플릿 리터럴 `` `...${값}...` `` | 글자 사이에 값을 끼워 넣기 | 카드 HTML 만들기 | 125~131행 |
| 구조분해 할당 `{ name, ... } = 객체` | 상자에서 필요한 물건만 꺼내기 | 저장소 정보 꺼내기, `scrollY` 꺼내기 | 55, 125, 135행 |
| `map` | 배열의 모든 칸을 다른 모양으로 변환 | 저장소 데이터 → 카드 HTML | 152행 |
| `filter` | 조건에 맞는 칸만 남기기 | 남의 것 복사한(fork) 저장소 빼기 | 176행 |
| `forEach` | 배열을 하나씩 돌며 작업 | 링크·섹션·입력칸마다 이벤트 연결 | 38, 110, 219행 |

**비유:** 자재 목록(배열)이 있을 때
- `map` = 모든 자재에 라벨을 붙여 새 목록 만들기
- `filter` = 규격 맞는 자재만 골라내기
- `forEach` = 자재 하나하나 검수하기

### 5-5. fetch + async/await, 그리고 4가지 상태

**한 줄 답:** 서버에 주문서를 보내고(`fetch`), 물건이 올 때까지 기다린(`await`) 뒤, 결과에 따라 화면을 4가지 중 하나로 바꿉니다.

| 단계 | 위치 |
|---|---|
| 상태 변수 `projectState` | `js/main.js` 118행 |
| 상태별 화면 그리기 `renderProjects` | 134~154행 |
| 상태 바꾸고 다시 그리기 `setProjectState` | 157~160행 |
| `async` / `try` / `await fetch` / `catch` | 163~186행 |
| 403 처리 (`response.ok` 검사) | 170~172행 |
| 스피너 모양 | `css/style.css` 266행 |

> GitHub API는 로그인 없이 **1시간에 60번**까지만 부를 수 있어서, 새로고침을 너무 자주 하면 403 에러가 납니다. 그때도 에러 화면이 뜨도록 만들었습니다.

### 5-6. 이벤트 → 상태 변경 → 화면 업데이트 (React의 기초)

**한 줄 답:** 화면을 직접 만지지 않고, **상태(변수)를 바꾼 뒤 render 함수가 그 상태대로 화면을 다시 그리게** 합니다.

**비유:** 플랜트 제어반. 운전원이 스위치를 누르면(이벤트) 설정값이 바뀌고(상태), 계기판 표시가 그 값을 따라 바뀝니다(화면).

이 프로젝트에 있는 3가지 흐름:

| # | 이벤트 | 상태 | 화면 업데이트 | 위치 |
|---|---|---|---|---|
| 1 | 다크모드 버튼 클릭 | `theme` = light ↔ dark (+ localStorage 저장) | `renderTheme()` → `<html data-theme>` 변경 → CSS 변수 색 전체 교체 | `js/main.js` 80~93행, `css/style.css` 25행 |
| 2 | 페이지 열림 / 다시 시도 클릭 | `projectState.status` = loading·success·error·empty | `renderProjects()` → Projects 영역 교체 | 118~188행 |
| 3 | 폼에 입력 / 제출 | 칸마다 오류 문장 (있음/없음) | `renderFieldError()` → 오류 문구·빨간 테두리 | 196~240행 |

---

## 6. 인터랙션 기능별 동작 원리

### 6-1. 다크 모드 + 새로고침 후 유지

- `localStorage` = 브라우저 안의 **작은 사물함**. 창을 닫았다 열어도 내용이 남습니다.
- CSS는 `:root`(기본 색)와 `[data-theme="dark"]`(어두운 색) 두 벌의 변수만 준비해 두고, JS는 **스위치(속성 하나)** 만 바꿉니다.

### 6-2. 문의 폼 검사

- 글자를 칠 때마다(`input` 이벤트) 그 칸만 다시 검사해서 오류가 바로 사라집니다. (`js/main.js` 219~224행)
- `<form novalidate>`(`index.html` 82행): 브라우저 기본 말풍선 대신 직접 만든 검사를 쓰겠다는 표시입니다.

### 6-3. 스크롤 관련 3가지

- **부드러운 스크롤:** 메뉴 링크 클릭 → `preventDefault()`로 순간 이동을 막고 → `scrollIntoView({ behavior: 'smooth' })`로 미끄러지듯 이동 (`js/main.js` 38~48행)
- **스크롤 애니메이션:** `IntersectionObserver` = 섹션마다 붙인 **감지 센서**. 섹션이 화면에 20% 들어오면 `show` 클래스를 붙여 아래에서 떠오르게 합니다. (`js/main.js` 101~110행, `css/style.css` 355~364행)

### 6-4. 반응형 (모바일 퍼스트)

| 화면 폭 | 모습 |
|---|---|
| 기본 (휴대폰) | 메뉴 숨김 · 햄버거 보임 · 세로 배치 |
| 768px 이상 (태블릿) | 햄버거 숨김 · 메뉴 가로 · 사진과 글 나란히 |
| 1024px 이상 (데스크톱) | 제목 더 크게 · 여백 넓게 |

- **모바일 퍼스트** = 작은 집(휴대폰)을 먼저 짓고, 땅이 넓어지면(`@media (min-width: …)`) 증축하는 방식입니다.
- `index.html` 6행의 `viewport` 설정이 있어야 휴대폰이 화면을 제 폭으로 보여 줍니다.

---

## 7. 용어 사전

| 용어 | 한 줄 뜻 | 비유 | 적용 위치 |
|---|---|---|---|
| HTML | 웹페이지의 내용과 구조 | 설계 도면 | `index.html` |
| CSS | 모양·색·배치 | 마감 사양서 | `css/style.css` |
| JavaScript | 동작과 반응 | 제어반 | `js/main.js` |
| 시맨틱 태그 | 의미가 담긴 태그 이름 | 도면의 방 이름 | `index.html` 16~106행 |
| 앵커 링크 | `href="#아이디"`로 같은 페이지 안 이동 | 건물 안내도 화살표 | `index.html` 25~28, 42~43행 |
| `alt` | 이미지가 안 보일 때 대신 읽는 설명 | 사진 밑 캡션 | `index.html` 51행 |
| `label for` / `id` | 이름표와 입력칸을 짝짓기 | 밸브에 붙인 태그 번호 | `index.html` 84~94행 |
| `defer` | HTML을 다 읽은 뒤 JS 실행 | 골조 끝나고 설비 시운전 | `index.html` 11행 |
| CSS 변수 `:root` | 색·간격을 이름 붙여 한곳에 저장 | 마감 사양표 | `css/style.css` 5~22행 |
| `[data-theme="dark"]` | 다크 모드일 때 덮어쓸 변수 | 야간 조명 모드 사양 | `css/style.css` 25~34행 |
| Flexbox | 한 줄 정렬 | 선반에 한 줄로 놓기 | `css/style.css` 89행 |
| Grid | 격자 배치 | 주차장 칸 나누기 | `css/style.css` 227행 |
| `auto-fit` + `minmax` | 폭에 맞춰 칸 수 자동 조절 | 땅 크기 따라 주차칸 수 자동 | `css/style.css` 229행 |
| 미디어쿼리 `@media` | 화면 폭에 따라 다른 스타일 | 대지 크기별 증축 계획 | `css/style.css` 369, 393행 |
| 모바일 퍼스트 | 작은 화면부터 설계 | 작은 집 먼저 짓고 증축 | `css/style.css` 전체 |
| 브레이크포인트 | 레이아웃이 바뀌는 폭 | 증축 기준선 | 768px, 1024px |
| `hover` / `transition` | 마우스 올릴 때 효과 / 부드럽게 변하기 | 센서등이 서서히 켜짐 | `css/style.css` 181~187, 239~244행 |
| `box-shadow` | 그림자 | 입체감 주는 음영 | `css/style.css` 238행 |
| DOM | 브라우저가 HTML을 읽어 만든 "요소 나무" | 도면을 3D 모델로 바꾼 것 | JS가 조작하는 대상 전체 |
| `querySelector(All)` | CSS 선택자로 요소 찾기 | 도면에서 부재 번호로 찾기 | `js/main.js` 14~24행 |
| `addEventListener` | 요소에 이벤트 귀 달기 | 감지기 설치 | `js/main.js` 30, 39, 54, 70, 88, 220, 227행 |
| 이벤트 | 사용자 행동 신호 (click·submit·scroll·input) | 스위치 조작 신호 | 위와 같음 |
| `preventDefault()` | 브라우저 기본 동작 막기 | 자동 동작 인터록 | `js/main.js` 40, 228행 |
| `classList` add·remove·toggle | 클래스 붙이기·떼기·뒤집기 | 표지판 걸고 떼기 | `js/main.js` 31, 46, 58~66, 104, 212행 |
| `textContent` / `innerHTML` | 글자만 넣기 / HTML째 넣기 | 명판 글씨 바꾸기 / 부재 통째 교체 | `js/main.js` 85, 136~152, 211행 |
| `const` / `let` | 안 바뀌는 값 / 바뀌는 값 | 설계 고정값 / 운전 변수 | `js/main.js` 전체 (`var` 0개) |
| 화살표 함수 | 짧은 함수 표기 `() => {}` | 약식 도면 기호 | `js/main.js` 곳곳 |
| 템플릿 리터럴 | `` ` `` 안에 `${값}` 끼워 넣기 | 빈칸 채우는 양식지 | `js/main.js` 125~131행 |
| 구조분해 할당 | 객체에서 필요한 값만 꺼내기 | 공구함에서 필요한 공구만 | `js/main.js` 55, 125, 135행 |
| 전개 문법 `...` | 객체·배열 내용을 펼쳐 복사 | 기존 도면 복사 후 일부 수정 | `js/main.js` 158, 231행 |
| `map` / `filter` / `forEach` | 변환 / 거르기 / 하나씩 처리 | 라벨 붙이기 / 규격 검수 / 순회 점검 | `js/main.js` 152, 176, 38행 |
| API | 다른 프로그램에 데이터 달라고 하는 창구 | 자재 발주 창구 | GitHub API |
| `fetch` | 인터넷으로 데이터 요청 | 발주서 보내기 | `js/main.js` 167행 |
| 비동기 / `async`·`await` | 기다리는 동안 멈추지 않기 / 기다릴 곳 표시 | 자재 올 동안 다른 공정 진행 | `js/main.js` 163~186행 |
| `try` / `catch` | 실패해도 멈추지 않고 대처 | 안전밸브 | `js/main.js` 166, 183행 |
| HTTP 403 | 접근 거부 (호출 횟수 초과 등) | 출입 통제 | `js/main.js` 170행 |
| 상태 (state) | 지금 화면이 어떤 상황인지 담은 변수 | 운전 모드 표시등 | `theme`, `projectState` |
| 렌더링 (render) | 상태대로 화면을 그리는 일 | 계기판 표시 갱신 | `renderTheme`, `renderProjects`, `renderFieldError` |
| `localStorage` | 브라우저에 값 저장 | 개인 사물함 | `js/main.js` 80, 90행 |
| `IntersectionObserver` | 요소가 화면에 보이는지 감시 | 근접 센서 | `js/main.js` 101행 |
| threshold | 몇 % 보일 때 반응할지 | 센서 감도 | 0.2 (11행) |
| 정규표현식 | 글자 모양 규칙 검사 | 규격 게이지 | 이메일 검사 196행 |
| GitHub Pages | GitHub가 무료로 웹사이트를 열어 주는 기능 | 무료 전시장 | 8장 배포 |

---

## 8. 명령어 · 단축키

### 8-1. VS Code · 브라우저

| 명령/단축키 | 하는 일 | 언제 쓰나 |
|---|---|---|
| `Open with Live Server` | 로컬 서버로 페이지 열기 + 저장 시 자동 새로고침 | 개발 중 화면 확인 |
| `Ctrl + S` (Mac `Cmd + S`) | 파일 저장 | 수정 후 |
| `Ctrl + Shift + V` | README 미리보기 | 이 문서 보기 |
| `F12` (Mac `Cmd + Option + I`) | 개발자 도구 열기 | 오류 확인 |
| 개발자 도구 → **Console** 탭 | JS 오류·`console.error` 확인 | API 오류 확인 |
| 개발자 도구 → **휴대폰 아이콘** (`Ctrl + Shift + M`) | 모바일 화면 흉내 | 반응형 확인 |
| 개발자 도구 → **Application → Local Storage** | 저장된 `theme` 값 보기 | 다크 모드 저장 확인 |
| 개발자 도구 → **Network → Offline** | 인터넷 끊긴 상황 흉내 | 에러 상태 화면 확인 |

### 8-2. Git (배포할 때)

| 명령어 | 하는 일 | 비유 |
|---|---|---|
| `git init` | 이 폴더를 Git 관리 시작 | 공사 일지 새로 만들기 |
| `git add .` | 바뀐 파일 전부 올릴 준비 | 보낼 서류 봉투에 넣기 |
| `git commit -m "메시지"` | 변경 내용을 기록으로 저장 | 일지에 한 줄 기록 |
| `git branch -M main` | 기본 가지 이름을 main으로 | 일지 제목 정하기 |
| `git remote add origin 주소` | GitHub 저장소 주소 연결 | 보낼 주소 등록 |
| `git push -u origin main` | GitHub로 올리기 | 택배 발송 |

---

## 9. 배포 방법 (GitHub Pages)

1. GitHub에 새 저장소 만들기 → 2. `portfolio` 폴더 내용 push → 3. Settings → Pages에서 `main` / root 선택 → 4. 1~2분 뒤 URL 생성 → 5. README 맨 위 URL 칸에 기입

1. GitHub에서 새 저장소를 만듭니다. (예: `portfolio`)
2. VS Code 터미널에서 `portfolio` 폴더 안으로 이동한 뒤 8-2의 명령어를 순서대로 입력합니다.
3. 저장소 **Settings → Pages → Branch: `main`, 폴더: `/ (root)` → Save**
4. 잠시 뒤 `https://아이디.github.io/portfolio/` 주소가 생깁니다.
5. 그 주소에서 메뉴·다크모드·API·폼이 모두 되는지 확인하고, 스크린샷을 다시 찍어 `screenshots/`를 바꿉니다.

---

## 10. 요구사항 체크표

| 요구사항 | 충족 | 위치 |
|---|---|---|
| 폴더 분리 (`index.html`, `css/`, `js/`, `images/`) | ✅ | 2-1 |
| 외부 CSS·JS 연결, JS `defer` | ✅ | `index.html` 9, 11행 |
| 시맨틱 태그 + 6개 섹션 + 앵커 링크 | ✅ | 5-1 |
| `alt`, `label for`-`id` | ✅ | `index.html` 51, 84~94행 |
| CSS 변수 + 다크 변수 | ✅ | `css/style.css` 5, 25행 |
| 메뉴 Flexbox, 카드 Grid(`auto-fit`·`minmax`) | ✅ | 5-2 |
| 모바일 퍼스트, 768/1024px, 모바일 햄버거 | ✅ | 6-4 |
| hover + transition, 카드 box-shadow | ✅ | `css/style.css` 181~244행 |
| `const`/`let`만, `onclick` 없음, 인라인 style 없음 | ✅ | 전체 |
| querySelector(All), textContent/innerHTML, classList | ✅ | 5-3, 7장 |
| click·submit·scroll·input, preventDefault | ✅ | 5-3, 6-2 |
| 햄버거, 부드러운 스크롤, 맨 위로(300px), 메뉴 색(60px) | ✅ | 6-3 |
| 다크 모드 + localStorage | ✅ | 6-1 |
| 스크롤 애니메이션 (threshold 0.2) | ✅ | 6-3 |
| 폼: 필수값, 이메일 형식, 칸 근처 오류, 성공 메시지 | ✅ | 6-2 |
| 화살표 함수, 템플릿 리터럴, 구조분해, map·filter·forEach | ✅ | 5-4 |
| fetch + async/await + try/catch, 4가지 상태, 403 처리 | ✅ | 5-5 |
| 상태 → 렌더링 흐름 3개 이상 | ✅ | 5-6 |
| GitHub Pages 배포 | ⏳ 배포 후 기입 | 9장 |

---

© 2026 김종민
