# 김종민 자기소개 포트폴리오

순수 HTML · CSS · JavaScript만으로 만든 반응형 자기소개 웹페이지입니다.

| 항목 | 내용 |
|---|---|
| 미션 | 코디세이 정규과정 1-1 · 나를 소개하는 웹페이지 처음부터 만들기 |
| 사용 기술 | HTML5, CSS3, JavaScript(ES6+), GitHub REST API (외부 라이브러리 없음) |
| 배포 URL | 배포 후 기입 |

## 1. 실행 방법

1. VS Code에서 `portfolio` 폴더를 엽니다.
2. 확장 프로그램 **Live Server**를 설치합니다.
3. `index.html`에서 마우스 오른쪽 → **Open with Live Server**
4. 본인 저장소를 보려면 `js/main.js` 8행의 `'octocat'`(GitHub 예시 계정)을 본인 아이디로 바꿉니다.

### 미션 기준값

| 기능 | 기준값 | 적용위치 |
|---|---|---|
| 맨 위로 버튼이 나타나는 스크롤 거리 | 300px | `js/main.js` 9행 |
| 메뉴 배경색이 바뀌는 스크롤 거리 | 60px | `js/main.js` 10행 |
| 스크롤 애니메이션 threshold | 0.2 | `js/main.js` 11행 |
| 반응형 브레이크포인트 | 768px, 1024px | `css/style.css` 369, 393행 |

## 2. 폴더 구조

| 경로 | 역할 |
|---|---|
| `index.html` | 페이지 뼈대 (시맨틱 태그, 6개 섹션) |
| `css/style.css` | 색·배치·반응형·다크 모드 변수 |
| `js/main.js` | 이벤트 · 상태 · 화면 업데이트 · GitHub API |
| `images/` | 프로필 이미지 |
| `screenshots/` | 데스크톱 · 모바일 · 다크 모드 캡처 |

## 3. 학습 목표별 설명

| 학습 목표 | 한 줄 답 | 적용위치 |
|---|---|---|
| 시맨틱 태그를 쓰는 이유와 구조 설계 기준 | 태그 이름만으로 영역의 의미를 알 수 있게 하려고 씁니다. 방문자가 읽는 순서(소개 → 경력 → 기술 → 작업물 → 연락)대로 섹션을 배치했습니다. | `index.html` 16~106행 |
| Flexbox와 Grid의 차이 | Flexbox는 한 줄 정렬(메뉴 바), Grid는 가로·세로 격자 배치(프로젝트 카드)에 씁니다. | `css/style.css` 89행, 227~229행 |
| querySelector → addEventListener 흐름 | 요소를 찾아 변수에 담고, 그 요소에 이벤트를 연결해 동작 시 함수를 실행합니다. | `js/main.js` 14~24행, 30~32행 |
| 화살표 함수 · 구조분해 할당 · map/filter | 짧게 쓰고, 필요한 값만 꺼내고, 배열을 변환(map)하거나 걸러(filter) 카드를 만듭니다. | `js/main.js` 125~131, 152, 176행 |
| fetch · async/await와 로딩/성공/실패 표현 | 데이터를 기다렸다 받아오고, 상태 값(loading·success·error·empty)에 따라 화면을 바꿉니다. | `js/main.js` 118~186행 |
| 이벤트 → 상태 변경 → DOM 업데이트 | 이벤트가 상태 변수를 바꾸고, render 함수가 그 상태대로 화면을 다시 그립니다. (다크 모드 · API · 폼 3가지) | `js/main.js` 80~93, 134~160, 196~240행 |

## 4. 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](screenshots/desktop.png) | ![모바일 화면](screenshots/mobile.png) | ![다크 모드 화면](screenshots/dark.png) |

## 5. 요구사항 체크표

| 요구사항 | 충족 | 적용위치 |
|---|---|---|
| 폴더 분리, 외부 CSS·JS 연결(`defer`) | ✅ | `index.html` 9, 11행 |
| 시맨틱 태그, 6개 섹션, 앵커 링크, `alt`, `label for` | ✅ | `index.html` 16~106행 |
| CSS 변수, 다크 모드 변수 | ✅ | `css/style.css` 5, 25행 |
| 메뉴 Flexbox, 카드 Grid(`auto-fit` · `minmax`) | ✅ | `css/style.css` 89, 229행 |
| 모바일 퍼스트, 768/1024px, 모바일 햄버거 | ✅ | `css/style.css` 369, 393행 |
| hover + transition, 카드 box-shadow | ✅ | `css/style.css` 181~244행 |
| `const`/`let`만 사용, `onclick`·인라인 style 없음 | ✅ | 전체 |
| 햄버거, 부드러운 스크롤, 맨 위로, 메뉴 색 변경 | ✅ | `js/main.js` 30~72행 |
| 다크 모드 + localStorage 유지 | ✅ | `js/main.js` 80~93행 |
| 스크롤 애니메이션 (IntersectionObserver) | ✅ | `js/main.js` 101~110행 |
| 폼 필수값·이메일 검사, 오류 표시, 성공 메시지 | ✅ | `js/main.js` 196~240행 |
| GitHub API 4가지 상태, 403 처리, try/catch | ✅ | `js/main.js` 118~188행 |
| GitHub Pages 배포 | ⏳ | 배포 후 기입 |

## 6. 핵심 용어·명령어

| 용어/명령 | 한 줄 뜻 | 적용위치 |
|---|---|---|
| 시맨틱 태그 | 의미가 담긴 태그 (`header`, `main`, `section` 등) | `index.html` 16~106행 |
| CSS 변수 `:root` | 색·간격을 이름 붙여 한곳에 저장 | `css/style.css` 5~22행 |
| Flexbox / Grid | 한 줄 정렬 / 격자 배치 | `css/style.css` 89, 227행 |
| `@media` | 화면 폭에 따라 다른 스타일 적용 | `css/style.css` 369, 393행 |
| `querySelector` | CSS 선택자로 요소 찾기 | `js/main.js` 14~24행 |
| `addEventListener` | 요소에 이벤트 연결 | `js/main.js` 30, 54, 88, 227행 |
| `preventDefault()` | 브라우저 기본 동작 막기 | `js/main.js` 40, 228행 |
| `classList` | 클래스 붙이기·떼기·뒤집기 | `js/main.js` 31, 58, 104행 |
| `localStorage` | 브라우저에 값 저장 | `js/main.js` 80, 90행 |
| `IntersectionObserver` | 요소가 화면에 보이는지 감시 | `js/main.js` 101행 |
| `fetch` · `async/await` | 데이터 요청 · 기다렸다 받기 | `js/main.js` 163~186행 |
| `map` / `filter` | 배열 변환 / 조건 거르기 | `js/main.js` 152, 176행 |
| Open with Live Server | 저장하면 자동 새로고침되는 미리보기 | VS Code |
| `F12` | 개발자 도구 (Console·모바일 보기) | 브라우저 |
| `git add` → `commit` → `push` | GitHub에 올리기 | 배포 |

---

© 2026 김종민
