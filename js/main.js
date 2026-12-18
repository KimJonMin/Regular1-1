// =========================================================
// main.js — 웹페이지의 "제어반"
// 모든 기능은 같은 흐름을 따른다:
//   ① 사용자 이벤트  →  ② 상태 변경  →  ③ 화면 업데이트(render)
// =========================================================

// ---------- 설정값 (README에 명시한 기준값) ----------
const GITHUB_USER = 'octocat';   // ★ 본인 GitHub 아이디로 바꾸세요 (지금은 GitHub 공식 예시 계정)
const SCROLL_TOP_LIMIT = 300;    // 이만큼(px) 내려가면 "맨 위로" 버튼 표시
const NAV_COLOR_LIMIT = 60;      // 이만큼(px) 내려가면 메뉴 배경색 변경
const OBSERVER_THRESHOLD = 0.2;  // 섹션이 20% 보이면 애니메이션 시작

// ---------- DOM 요소 선택 (querySelector / querySelectorAll) ----------
const header = document.querySelector('#header');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#navMenu');
const themeToggle = document.querySelector('#themeToggle');
const scrollTopBtn = document.querySelector('#scrollTop');
const anchorLinks = document.querySelectorAll('a[href^="#"]'); // "#"으로 시작하는 모든 링크
const fadeSections = document.querySelectorAll('.fade-in');
const projectStatus = document.querySelector('#projectStatus');
const projectGrid = document.querySelector('#projectGrid');
const contactForm = document.querySelector('#contactForm');
const successMsg = document.querySelector('#successMsg');


// =========================================================
// a. 햄버거 메뉴 토글 (click → active 클래스 토글)
// =========================================================
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active'); // 있으면 빼고, 없으면 붙임
});


// =========================================================
// b. 부드러운 스크롤 (click → 기본 점프 막기 → 부드럽게 이동)
// =========================================================
anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault(); // 링크의 기본 동작(순간 이동) 막기

    const targetId = link.getAttribute('href'); // 예: "#about"
    const target = document.querySelector(targetId);
    target.scrollIntoView({ behavior: 'smooth' });

    navMenu.classList.remove('active'); // 모바일 메뉴는 이동 후 닫기
  });
});


// =========================================================
// c·d. 스크롤 이벤트: 맨 위로 버튼 표시 + 메뉴 배경색 변경
// =========================================================
window.addEventListener('scroll', () => {
  const { scrollY } = window; // 구조분해 할당: window.scrollY 꺼내기

  if (scrollY >= SCROLL_TOP_LIMIT) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }

  if (scrollY >= NAV_COLOR_LIMIT) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// =========================================================
// e. 다크 모드 — [상태 → 렌더링 흐름 ①]
//    클릭 → theme 상태 변경 → 화면 전체 색 변경 + localStorage 저장
// =========================================================
// 상태: 저장된 값이 있으면 그것을, 없으면 'light'
let theme = localStorage.getItem('theme') || 'light';

// 화면 업데이트 함수: 상태(theme)를 보고 화면을 맞춘다
const renderTheme = () => {
  document.documentElement.setAttribute('data-theme', theme); // <html data-theme="...">
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
};

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark'; // 상태 변경
  localStorage.setItem('theme', theme);        // 브라우저에 저장 → 새로고침 후에도 유지
  renderTheme();                               // 화면 업데이트
});

renderTheme(); // 처음 열 때 저장된 테마 적용


// =========================================================
// f. 스크롤 애니메이션 (Intersection Observer)
//    섹션이 화면에 20% 이상 들어오면 show 클래스 추가
// =========================================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target); // 한 번 나타나면 감시 종료
    }
  });
}, { threshold: OBSERVER_THRESHOLD });

fadeSections.forEach((section) => observer.observe(section));


// =========================================================
// GitHub API 연동 — [상태 → 렌더링 흐름 ②]
//    API 호출 → 상태(loading/success/error/empty) 변경 → Projects 화면 변경
// =========================================================
// 상태: 지금 무슨 상황인지 + 받아온 저장소 목록
let projectState = { status: 'loading', repos: [] };

// 글자 속 < > 같은 기호가 HTML로 해석되지 않도록 바꿔 주는 도우미
const escapeHTML = (text) =>
  String(text).replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);

// 저장소 1개 → 카드 HTML 1개 (템플릿 리터럴 + 구조분해 할당)
const createCard = ({ name, description, html_url, stargazers_count, language }) => `
  <article class="card">
    <h3><a href="${html_url}" target="_blank" rel="noopener">${escapeHTML(name)}</a></h3>
    <p>${escapeHTML(description || '설명이 없습니다.')}</p>
    <p class="card-meta">⭐ ${stargazers_count} · ${escapeHTML(language || '기타')}</p>
  </article>
`;

// 화면 업데이트 함수: 상태에 따라 4가지 화면 중 하나를 보여준다
const renderProjects = () => {
  const { status, repos } = projectState;
  projectGrid.innerHTML = '';

  if (status === 'loading') {
    projectStatus.innerHTML = '<div class="spinner"></div><p>로딩 중...</p>';
  } else if (status === 'error') {
    projectStatus.innerHTML = `
      <p>프로젝트를 불러올 수 없습니다.</p>
      <button type="button" class="btn" id="retryBtn">다시 시도</button>
    `;
    // 방금 만든 버튼에 이벤트 연결 → 누르면 다시 불러오기
    document.querySelector('#retryBtn').addEventListener('click', loadProjects);
  } else if (status === 'empty') {
    projectStatus.textContent = '표시할 프로젝트가 없습니다.';
  } else {
    projectStatus.textContent = '';
    // map: 저장소 배열 → 카드 HTML 배열 → join으로 한 덩어리로 합치기
    projectGrid.innerHTML = repos.map(createCard).join('');
  }
};

// 상태를 바꾸고 곧바로 화면을 다시 그리는 함수
const setProjectState = (newState) => {
  projectState = { ...projectState, ...newState };
  renderProjects();
};

// 비동기 함수: 데이터를 기다렸다가(await) 받아온다
async function loadProjects() {
  setProjectState({ status: 'loading' });

  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos`);

    // 403(호출 횟수 초과), 404(아이디 없음) 등은 에러로 처리
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    // filter: 다른 사람 것을 복사한(fork) 저장소는 빼고 내 것만
    const myRepos = data.filter((repo) => !repo.fork);

    if (myRepos.length === 0) {
      setProjectState({ status: 'empty', repos: [] });
    } else {
      setProjectState({ status: 'success', repos: myRepos });
    }
  } catch (error) {
    console.error('GitHub API 오류:', error);
    setProjectState({ status: 'error', repos: [] });
  }
}

loadProjects();


// =========================================================
// 문의 폼 검사 — [상태 → 렌더링 흐름 ③]
//    입력/제출 → 오류 상태 변경 → 오류 메시지 표시/숨김
// =========================================================
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // "글자@글자.글자" 모양

// 칸 하나를 검사해서 오류 문장을 돌려준다 (문제 없으면 빈 문자열)
const getError = (id, value) => {
  const text = value.trim();
  if (text === '') return '필수 입력 항목입니다.';
  if (id === 'email' && !EMAIL_PATTERN.test(text)) return '이메일 형식이 올바르지 않습니다.';
  return '';
};

// 칸 하나의 오류 상태를 화면에 반영한다
const renderFieldError = (input) => {
  const message = getError(input.id, input.value);
  const errorBox = document.querySelector(`#${input.id}Error`);

  errorBox.textContent = message;                       // 입력칸 바로 아래에 표시
  input.classList.toggle('invalid', message !== '');    // 오류면 빨간 테두리
  return message === '';                                // 통과 여부
};

const fields = contactForm.querySelectorAll('input, textarea');

// input 이벤트: 글자를 칠 때마다 다시 검사
fields.forEach((field) => {
  field.addEventListener('input', () => {
    renderFieldError(field);
    successMsg.textContent = '';
  });
});

// submit 이벤트: 제출 버튼을 눌렀을 때
contactForm.addEventListener('submit', (event) => {
  event.preventDefault(); // 페이지 새로고침(기본 제출) 막기

  // 모든 칸 검사 → 하나라도 실패하면 false
  const results = [...fields].map(renderFieldError);
  const isValid = results.every((ok) => ok);

  if (isValid) {
    successMsg.textContent = '메시지가 전송되었습니다. 감사합니다!';
    contactForm.reset();
  } else {
    successMsg.textContent = '';
  }
});
