document.addEventListener('DOMContentLoaded', () => {
  if (window.AOS) {
    AOS.init({ duration: 700, once: true, offset: 70 });
  }
 
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', '메뉴 열기');
    });
  });

  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-selected', String(selected));
      });

      projectCards.forEach((card) => {
        const shouldShow = selectedFilter === 'all' || card.dataset.category === selectedFilter;
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  const projectDetails = {
    product: {
      category: 'WEB / HTML · CSS',
      title: '토스 비즈니스 웹사이트 클론 코딩',
      description: '토스 비즈니스 공식 웹사이트를 참고하여 전체적인 레이아웃과 디자인을 구현한 클론 코딩 프로젝트입니다. 상단 네비게이션부터 메인 화면, 서비스 소개 및 하단 영역까지 실제 사이트의 구성을 분석하고 HTML과 CSS를 활용해 제작했습니다.',
      note: '토스 비지니스 사이트 바로가기',
      link: 'https://xeexo1.github.io/toss/'
    },
    lms: {
      category: 'TEAM PROJECT / PLANNING',
      title: '강의 관리 시스템',
      description: '기존 LMS의 불편한 점을 조사하고, 사용자가 강의와 과제, 알림 등의 정보를 더 편리하게 확인할 수 있도록 새로운 화면을 기획하고 제작했습니다.'
    },
    java: {
      category: 'JAVA · Data Processing / PRACTICE',
      title: 'Java 기초 실습',
      description: '텍스트 파일에 저장된 학생 정보를 Java로 읽어 이름, 생년월일, 학과, 전화번호, 취미, 출신고등학교 등의 데이터를 추출하고, 날짜 형식을 변환해 콘솔에 표 형태로 출력하는 프로그램을 구현했습니다.',
      note: 'Java 소스 코드 보기',
      link: 'https://github.com/xeexo1/java'
    }
  };

  const modal = document.querySelector('#project-modal');
  const modalCategory = document.querySelector('#modal-category');
  const modalTitle = document.querySelector('#modal-title');
  const modalDescription = document.querySelector('#modal-description');
  const modalNote = document.querySelector('#modal-note');

  document.querySelectorAll('.project-open').forEach((button) => {
    button.addEventListener('click', () => {
      const detail = projectDetails[button.dataset.project];
      if (!detail) return;
      modalCategory.textContent = detail.category;
      modalTitle.textContent = detail.title;
      modalDescription.textContent = detail.description;

      modalNote.textContent = detail.note || '';
      modalNote.href = detail.link || '#';
      modalNote.style.display = detail.note ? 'inline-block' : 'none';
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  modal.querySelectorAll('[data-close-modal]').forEach((element) => {
    element.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
});
