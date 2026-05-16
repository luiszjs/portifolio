// ── Dados ──────────────────────────────────────────
const skills = [
    { name: 'HTML & CSS', level: 'Cursando ADS', pct: 65 },
    { name: 'JavaScript', level: 'Cursando ADS', pct: 55 },
    { name: 'Lógica de Prog.', level: 'Cursando ADS', pct: 70 },
    { name: 'Informática', level: 'Intermediário', pct: 75 },
    { name: 'Hardware / CPU', level: 'Intermediário', pct: 70 },
    { name: 'Manutenção PC', level: 'Avançado', pct: 85 },
    { name: 'Trabalho em Equipe', level: 'Avançado', pct: 92 },
    { name: 'Comunicação', level: 'Avançado', pct: 88 },
];

const projects = [
    {
        title: 'Técnico em Informática — Reparos e Montagem',
        desc: 'Experiência em manutenção, montagem e reparo de computadores, diagnóstico de hardware e suporte técnico. atual 2026.',
        tags: ['Hardware', 'Manutenção', 'Suporte Técnico'],
        url: '#',
    },
    {
        title: 'Operador de Linha de Produção — 2eletro',
        desc: '6 meses na linha de produção e 6 meses no reparo de computadores atuando como técnico. em 2024.',
        tags: ['Produção', 'Técnico', 'Reparo'],
        url: '#',
    },
    {
        title: 'Frentista — Posto Baluarte',
        desc: 'Atendimento ao cliente, trabalho em equipe e rotinas operacionais. em 2022.',
        tags: ['Atendimento', 'Equipe'],
        url: '#',
    },
];

// ── Renderiza Skills ────────────────────────────────
function renderSkills() {
    const grid = document.getElementById('skillsGrid');
    if (!grid) return;

    grid.innerHTML = skills.map(s => `
    <div class="skill-item fade-in">
      <div class="skill-name">${s.name}</div>
      <div class="skill-level">${s.level}</div>
      <div class="skill-bar">
        <div class="skill-fill" data-pct="${s.pct}"></div>
      </div>
    </div>
  `).join('');
}

// ── Renderiza Projetos ──────────────────────────────
function renderProjects() {
    const list = document.getElementById('projectsList');
    if (!list) return;

    list.innerHTML = projects.map((p, i) => `
    <a class="project-item fade-in" href="${p.url}" target="_blank">
      <div class="proj-num">0${i + 1}</div>
      <div class="proj-content">
        <div class="proj-title">${p.title}</div>
        <div class="proj-desc">${p.desc}</div>
        <div class="proj-tags">
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
      </div>
      <div class="proj-arrow">↗</div>
    </a>
  `).join('');
}

// ── Animação de entrada (Intersection Observer) ─────
function initFadeIn() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-in, .skill-item, .project-item, .about p, .section-label').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}
// ── Animação das barras de skill ────────────────────
function animateSkillBars() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.skill-fill').forEach(bar => {
                    bar.style.width = bar.dataset.pct + '%';
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const grid = document.getElementById('skillsGrid');
    if (grid) observer.observe(grid);
}

// ── Menu mobile ─────────────────────────────────────
function initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
        links.classList.toggle('open');
    });

    links.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => links.classList.remove('open'));
    });
}

// ── Nav ativa no scroll ──────────────────────────────
function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(a => a.style.color = '');
                const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
                if (active) active.style.color = 'var(--c1)';
            }
        });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => observer.observe(s));
}

// ── Init ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    renderSkills();
    renderProjects();
    initMobileMenu();
    initActiveNav();

    // Pequeno delay para o observer pegar os elementos renderizados
    requestAnimationFrame(() => {
        initFadeIn();
        animateSkillBars();
    });
});