import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.scss';

const skills = [
  { number: '01', title: 'HTML / CSS', level: 'ADVANCED', description: '웹 표준을 바탕으로 구조와 스타일을 구현합니다. AI를 사용하기 전 하드코딩부터 시작하였습니다', tags: ['HTML', 'CSS', '웹 퍼블리싱'] },
  { number: '02', title: 'Frontend', level: 'INTERMEDIATE', description: '프레임워크를 활용해 웹 화면을 구현합니다. 주로 React활용에 능숙합니다', tags: ['React', 'Vue', 'JavaScript'] },
  { number: '03', title: 'UI Platform', level: 'EXPERIENCED', description: '프로젝트 환경에 맞는 다양한 UI 기술을 활용합니다.', tags: ['Nexacro N', 'Astro', 'jQuery'] },
  { number: '04', title: 'AI-Assisted Coding', level: 'AI COLLABORATION', description: 'GitHub Copilot과 Claude를 적극 활용해 아이디어를 빠르게 구현하고, 코드를 검토하며 완성도를 높입니다.', tags: ['GitHub Copilot', 'Claude', 'Vibe Coding'] },
];

const projects = [
  { id: '01', period: '2026.04 — 2026.06', client: '연합자산관리', company: '베이직', title: '연합자산관리 Migration', description: '넥사크로N 버전 퍼블리싱', role: '퍼블리셔', os: 'Windows 11', environment: '전자정부 프레임워크', tags: ['Nexacro N'], category: '퍼블리싱', theme: 'sage', mark: 'M' },
  { id: '02', period: '2025.12 — 2026.03', client: 'LX하우시스', company: '베이직', title: 'LX하우시스 글로벌 사이트', description: '글로벌 사이트 프로젝트 화면 퍼블리싱', role: '퍼블리셔', os: 'Windows 11', environment: 'Spring Boot', tags: ['Vue'], category: '퍼블리싱', theme: 'sand', mark: 'LX' },
  { id: '07', period: '2025.04 — 2025.05', company: '예진', title: 'React 프로젝트', description: '젤리AI 프로젝트', role: '프론트엔드', tags: [], category: '프론트엔드', theme: 'sage', mark: 'Y' },
  { id: '03', period: '2024.09 — 2024.11', client: 'ESM코리아', company: '앤비즈', title: '지마켓 / 옥션 운영', description: '이커머스 서비스 운영 퍼블리싱', role: '퍼블리셔', tags: ['HTML', 'CSS', 'Astro'], category: '퍼블리싱', theme: 'blue', mark: 'G' },
  { id: '04', period: '2023.06 — 2024.01', client: '한전KDN 나주', company: '이든아이티', title: '설비안전 CCTV', description: '설비안전 CCTV 웹 화면 구현', role: '퍼블리셔 / FE', tags: ['JavaScript', 'HTML'], category: '프론트엔드', theme: 'dark', mark: 'C' },
  { id: '05', period: '2022.11 — 2022.12', client: '이마트24', company: '올이즈널', title: '이마트24 신규 웹사이트', description: '편의점 신규 웹사이트 퍼블리싱', role: '퍼블리셔', tags: ['React'], category: '퍼블리싱', frontend: true, theme: 'yellow', mark: '24' },
  { id: '08', period: '2022.09 — 2022.10', company: '예일미디어', title: '예일미디어 근무 경력', description: '프로젝트명 미기재', role: '퍼블리싱 / FE', tags: [], category: '프론트엔드', theme: 'blue', mark: 'Y' },
  { id: '06', period: '2022.07 — 2022.08', client: '삼성닷컴', company: '비스톤스', title: '갤럭시 폴드 도슨트투어', description: '삼성닷컴 이벤트 페이지 퍼블리싱', role: '퍼블리셔', tags: ['HTML', 'CSS', 'jQuery'], category: '퍼블리싱', theme: 'lavender', mark: 'F' },
];

const experience = [
  ['2026.11 — 2026.12', '엠유', '키오스크 화면 퍼블리싱 및 프론트엔드'],
  ['2025.12 — 2026.06', '베이직인터네셔널', 'SI 소속 퍼블리싱', '팀원'],
  ['2025.04 — 2025.05', '예진', '프론트엔드', '대리'],
  ['2024.09 — 2024.11', '엔비즈', '퍼블리싱', '프리랜서'],
  ['2024.05 — 2024.09', '트립에이드', '퍼블리싱 / 프론트엔드', '매니저'],
  ['2023.06 — 2024.01', '이든아이티', '퍼블리싱 / 프론트엔드', '주임'],
  ['2022.11 — 2022.12', '올이즈널', '퍼블리싱', '프리랜서'],
  ['2022.09 — 2022.10', '예일미디어', '퍼블리싱 / 프론트엔드', '프리랜서'],
  ['2022.07 — 2022.08', '비스톤스', '퍼블리싱', '프리랜서'],
  ['2022.04 — 2022.07', '아마존소프트', '퍼블리싱'],
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '↓'}</span>;
}

function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-kicker"><span>{number}</span> / {eyebrow}</div>
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

function App() {
  const [filter, setFilter] = useState('전체');
  const visibleProjects = filter === '전체' ? projects : projects.filter((project) => project.category === filter || (filter === '프론트엔드' && project.frontend));

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const sections = document.querySelectorAll('main > section:not(.hero)');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          observer.unobserve(entry.target);
        }
      });
    });

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top >= window.innerHeight) {
        section.classList.add('scroll-reveal', 'is-pending');
        observer.observe(section);
      }
    });

    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove('scroll-reveal', 'is-pending'));
    };
  }, []);

  return (
    <>
      <header className="header">
        <a className="brand" href="#top" aria-label="유혁 포트폴리오 처음으로">HYUK<span>.</span></a>
        <nav aria-label="주요 메뉴">
          <a href="#about">ABOUT</a>
          <a href="#skills">SKILLS</a>
          <a href="#projects">PROJECTS</a>
          <a href="#experience">EXPERIENCE</a>
        </nav>
        <a className="header-contact" href="mailto:yhyhyh8@gmail.com">CONTACT <Arrow diagonal /></a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-inner wrap">
            <div className="hero-top"><span><i /> AVAILABLE FOR PROJECTS</span><span>PORTFOLIO / 2026</span></div>
            <div className="hero-content">
              <p className="hero-intro">안녕하세요, 웹 퍼블리셔 & 프론트엔드 개발자 유혁입니다.</p>
              <h1>Building<br /><em>better</em> web<br />experiences<span>.</span></h1>
              <div className="hero-bottom">
                <p>화면을 구현하는 일부터 사용자와 만나는 순간까지.<br />다양한 프로젝트에서 쌓아온 경험을 소개합니다.</p>
                <a className="round-arrow" href="#about" aria-label="소개로 스크롤"><Arrow /></a>
              </div>
            </div>
            <div className="hero-index"><span>FRONTEND DEVELOPER<br />& WEB PUBLISHER</span><span>SCROLL TO EXPLORE <Arrow /></span></div>
            <div className="hero-art" aria-hidden="true"><div className="art-ring ring-one" /><div className="art-ring ring-two" /><div className="art-dot" /><span>THE DETAILS<br />MAKE THE<br />DIFFERENCE.</span></div>
          </div>
        </section>

        <section className="about section wrap" id="about">
          <SectionHeading number="01" eyebrow="INTRODUCTION" title={<>좋은 화면은<br /><span className="muted">좋은 경험이 됩니다.</span></>} />
          <div className="about-body">
            <div className="about-symbol" aria-hidden="true">✳</div>
            <div className="about-copy">
              <p className="large-copy">다양한 환경에서의 경험을 바탕으로<br />웹을 만들어갑니다.</p>
              <p>웹 퍼블리싱을 중심으로 프론트엔드 개발까지, 프로젝트에 필요한 화면을 구현해 왔습니다. 공공 프로젝트부터 글로벌 사이트, 이커머스와 이벤트 페이지까지 다양한 도메인의 경험을 쌓았습니다.</p>
              <a className="text-link" href="#experience">경력 살펴보기 <Arrow diagonal /></a>
            </div>
          </div>
          <div className="about-facts">
            <div><span>FOCUS</span><strong>Publishing & Frontend</strong></div>
            <div><span>EXPERIENCE SINCE</span><strong>2022</strong></div>
            <div><span>LOCATION</span><strong>서울 · 인천 · 수도권</strong></div>
          </div>
        </section>

        <section className="skills-section section" id="skills">
          <div className="wrap">
            <SectionHeading number="02" eyebrow="SKILL INVENTORY" title={<>생각을 화면으로<br /><span className="muted">만드는 기술들.</span></>} description="프로젝트에서 사용하고 경험한 기술을 정리했습니다." />
            <div className="skill-grid">
              {skills.map((skill) => (
                <article className="skill-card" key={skill.number}>
                  <div className="skill-card-top"><span>{skill.number} / SKILL SET</span><span className="skill-icon">↗</span></div>
                  <div className="skill-card-main"><span className="level">{skill.level}</span><h3>{skill.title}</h3><p>{skill.description}</p></div>
                  <div className="tags">{skill.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </article>
              ))}
            </div>
            <p className="skills-note"><span>✳</span> 각 프로젝트의 목적과 환경에 맞춰 필요한 기술을 활용합니다.</p>
          </div>
        </section>

        <section className="projects-section section wrap" id="projects">
          <SectionHeading number="03" eyebrow="SELECTED WORK" title={<>경험으로 쌓아온<br /><span className="muted">프로젝트.</span></>} description="다양한 서비스와 환경에서 함께한 프로젝트와 근무 경력입니다." />
          <div className="project-toolbar">
            <span>SELECTED WORK <b>({String(visibleProjects.length).padStart(2, '0')})</b></span>
            <div className="filters" aria-label="프로젝트 분야 필터">
              {['전체', '퍼블리싱', '프론트엔드'].map((item) => <button key={item} type="button" className={filter === item ? 'active' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
            </div>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.id}>
                <div className={`project-visual ${project.theme}`}>
                  <span className="visual-index">{project.client ? 'PROJECT' : 'CAREER'} / {project.id}</span>
                  <div className="visual-window"><div className="window-top"><span /><span /><span /></div><div className="window-content"><span>{project.mark}</span><div><i /><i /><i /></div></div></div>
                  <span className="visual-caption">{project.client || project.company} / {project.period}</span>
                </div>
                <div className="project-meta"><span>{project.client || project.company}</span><span>{project.period}</span></div>
                <div className="project-title"><h3>{project.title}</h3><span aria-hidden="true">↗</span></div>
                <p className="project-description">{project.description} · {project.role}</p>
                <dl className="project-details">
                  <div><dt>근무회사</dt><dd>{project.company}</dd></div>
                  {project.os && <div><dt>OS</dt><dd>{project.os}</dd></div>}
                  {project.environment && <div><dt>개발환경</dt><dd>{project.environment}</dd></div>}
                </dl>
                <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-section section" id="experience">
          <div className="wrap">
            <SectionHeading number="04" eyebrow="CAREER JOURNEY" title={<>차곡차곡 쌓아온<br /><span className="muted">시간들.</span></>} description="함께한 곳과 맡았던 역할을 소개합니다." />
            <div className="experience-list">
              {experience.map(([period, company, role, position]) => (
                <div className="experience-row" key={`${period}-${company}`}>
                  <span className="exp-period">{period}</span><strong>{company}{position && <small className="exp-position">{position}</small>}</strong><span className="exp-role">{role}</span><span className="exp-arrow" aria-hidden="true">↗</span>
                </div>
              ))}
            </div>
            <div className="education" hidden>
              <div><span>EDUCATION & TRAINING</span><h3>배움도 계속 이어갑니다.</h3></div>
              <ul>
                <li><span>2026.04</span><strong>넥사크로 N 정규교육</strong><small>투비소프트</small></li>
                <li><span>2021.11 — 2022.02</span><strong>웹퍼블리싱 UI/UX 과정</strong><small>노원이젠아카데미</small></li>
                <li><span>2005.03 — 2010.02</span><strong>인터넷정보학과 · 전문학사</strong><small>경복대학</small></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="contact-section">
          <div className="wrap">
            <div className="contact-top"><span>05 / GET IN TOUCH</span><span>LET'S MAKE SOMETHING TOGETHER ✳</span></div>
            <div className="contact-body"><div><p>함께할 프로젝트가 있으신가요?</p><h2>Let's work<br /><em>together.</em></h2></div><a href="mailto:yhyhyh8@gmail.com" className="contact-arrow" aria-label="이메일 보내기"><Arrow diagonal /></a></div>
            <div className="contact-bottom"><a href="mailto:yhyhyh8@gmail.com">yhyhyh8@gmail.com ↗</a><a href="#top">BACK TO TOP ↑</a></div>
          </div>
        </section>
      </main>
      <footer><span>© 2026 yhyhyh8 ALL RIGHTS RESERVED.</span><span>DESIGNED FOR THE DETAILS.</span></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
