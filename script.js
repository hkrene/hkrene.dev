// ——— i18n: English / French ———
const LANG_KEY = 'portfolio-lang';
const DEFAULT_LANG = 'fr';

const translations = {
  fr: {
    navHome: 'Accueil',
    navAbout: 'À propos',
    navServices: 'Services',
    navContact: 'Contact',
    heroTitle: 'Bonjour ! Je suis <span class="text-emerald-500">Rene</span><br />Développeur <span class="text-amber-500">Fullstack</span> passionné',
    heroIntro: 'Je conçois et développe des applications web & mobiles modernes en utilisant React, React Native, AdonisJS et TailwindCSS. Disponible pour missions freelance ou collaborations techniques.',
    heroGithub: 'Mon github',
    heroContact: 'Me contacter',
    sectionHero: 'Hero section',
    sectionAbout: 'about section',
    aboutTitle: 'À propos de moi',
    aboutContent: 'Passionné par la tech et l\'innovation, je développe des solutions web & mobiles modernes, performantes et accessibles. Mon parcours m\'a permis de maîtriser les technologies les plus récentes et de collaborer sur des projets variés, du site vitrine à l\'application mobile complexe.<br /><span class="text-amber-500">Basé en Afrique, ouvert à l\'international.</span><br />Je m\'investis dans l\'éducation web3 et blockchain en Afrique francophone via <a href="https://coinlect.org" target="_blank" rel="noopener noreferrer" class="text-sky-400 hover:text-sky-300 underline">Coinlect</a> (coinlect.org), dont je suis le fondateur.',
    skillsTitle: 'Compétences',
    projectsTitle: 'Projets',
    viewProject: 'Voir le projet',
    project1Title: 'Dashboard Analytics',
    project1Desc: 'Tableau de bord interactif pour visualiser des données en temps réel, avec filtres avancés et animations.',
    project2Title: 'App Mobile Santé',
    project2Desc: 'Application mobile pour le suivi de la santé, notifications personnalisées et synchronisation cloud.',
    project3Title: 'Portfolio website',
    project3Desc: 'Portfolio personnel présentant le parcours et les réalisations de Debora Kayembe, avocate des droits humains, linguiste et militante politique, née au Congo.',
    project4Title: 'Mobile Services',
    project4Desc: 'Site web moderne et responsive pour un service de réparation téléphonique.',
    project5Title: 'Plateforme Freelance',
    project5Desc: 'Plateforme web pour mettre en relation freelances et clients, gestion de profils, messagerie et paiements sécurisés.',
    servicesTitle: 'Services',
    service1Title: 'Développement Web',
    service1Desc: 'Sites vitrines, applications web modernes, dashboards, e-commerce, SEO, performance et accessibilité.',
    service2Title: 'Développement Mobile',
    service2Desc: 'Applications mobiles cross-platform (iOS & Android) performantes, UI/UX soignée, notifications, synchronisation cloud.',
    service3Title: 'Conseil & Formation',
    service3Desc: 'Accompagnement technique, audit, formation sur les technologies modernes, ateliers personnalisés.',
    testimonialsTitle: 'Témoignages',
    contactTitle: 'Contact',
    contactName: 'Nom',
    contactEmail: 'Email',
    contactMessage: 'Message',
    contactSend: 'Envoyer',
    footerCopyright: '© Copyright {year}',
    pageTitle: 'Hirwa Rene - Développeur Web & Mobile',
  },
  en: {
    navHome: 'Home',
    navAbout: 'About',
    navServices: 'Services',
    navContact: 'Contact',
    heroTitle: 'Hi! I\'m <span class="text-emerald-500">Rene</span><br />Passionate <span class="text-amber-500">Fullstack</span> Developer',
    heroIntro: 'I design and build modern web & mobile applications using React, React Native, AdonisJS and TailwindCSS. Available for freelance work or technical collaborations.',
    heroGithub: 'My GitHub',
    heroContact: 'Contact me',
    sectionHero: 'Hero section',
    sectionAbout: 'about section',
    aboutTitle: 'About me',
    aboutContent: 'Passionate about tech and innovation, I build modern, performant and accessible web & mobile solutions. My journey has allowed me to master cutting-edge technologies and collaborate on varied projects, from landing pages to complex mobile apps.<br /><span class="text-amber-500">Based in Africa, open to international work.</span><br />I\'m into web3 and blockchain education in Francophone Africa via <a href="https://coinlect.org" target="_blank" rel="noopener noreferrer" class="text-sky-400 hover:text-sky-300 underline">Coinlect</a> (coinlect.org), of which I am the founder.',
    skillsTitle: 'Skills',
    projectsTitle: 'Projects',
    viewProject: 'View project',
    project1Title: 'Dashboard Analytics',
    project1Desc: 'Interactive dashboard to visualize real-time data with advanced filters and animations.',
    project2Title: 'Health Mobile App',
    project2Desc: 'Mobile app for health tracking, personalized notifications and cloud sync.',
    project3Title: 'Portfolio website',
    project3Desc: 'Personal portfolio showcasing the journey and achievements of Debora Kayembe, a Congolese-born human rights lawyer, linguist, and political activist.',
    project4Title: 'Mobile Services',
    project4Desc: 'Modern responsive website for a phone repair service.',
    project5Title: 'Freelance Platform',
    project5Desc: 'Web platform connecting freelancers and clients, with profile management, messaging and secure payments.',
    servicesTitle: 'Services',
    service1Title: 'Web Development',
    service1Desc: 'Landing pages, modern web apps, dashboards, e-commerce, SEO, performance and accessibility.',
    service2Title: 'Mobile Development',
    service2Desc: 'Cross-platform mobile apps (iOS & Android), polished UI/UX, notifications, cloud sync.',
    service3Title: 'Consulting & Training',
    service3Desc: 'Technical support, audits, training on modern technologies, custom workshops.',
    testimonialsTitle: 'Testimonials',
    contactTitle: 'Contact',
    contactName: 'Name',
    contactEmail: 'Email',
    contactMessage: 'Message',
    contactSend: 'Send',
    footerCopyright: '© Copyright {year}',
    pageTitle: 'Hirwa Rene - Web & Mobile Developer',
  },
};

function getStoredLang() {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (stored === 'en' || stored === 'fr') return stored;
  } catch (_) {}
  return DEFAULT_LANG;
}

function setStoredLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (_) {}
}

function applyLanguage(lang) {
  const t = translations[lang] || translations[DEFAULT_LANG];
  if (!t) return;
  document.documentElement.lang = lang;
  if (t.pageTitle) document.title = t.pageTitle;

  const year = new Date().getFullYear();
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] != null) {
      el.textContent = String(t[key]).replace(/\{year\}/g, year);
    }
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key] != null) el.innerHTML = t[key];
  });

  document.querySelectorAll('[data-lang-en]').forEach(el => {
    el.classList.toggle('hidden', lang !== 'en');
  });
  document.querySelectorAll('[data-lang-fr]').forEach(el => {
    el.classList.toggle('hidden', lang !== 'fr');
  });

  document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
    const value = btn.getAttribute('data-lang-value');
    const active = value === lang;
    btn.classList.toggle('text-amber-500', active);
    btn.classList.toggle('font-semibold', active);
    btn.classList.toggle('text-zinc-400', !active);
  });
}

function initLanguageToggle() {
  let lang = getStoredLang();
  applyLanguage(lang);

  document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = e.currentTarget.getAttribute('data-lang-value');
      if (target === 'en' || target === 'fr') {
        lang = target;
        setStoredLang(lang);
        applyLanguage(lang);
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initLanguageToggle);

// Apparition animée des sections au scroll
const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
                if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in');
                }
        });
}, { threshold: 0.15 });

document.querySelectorAll('section').forEach(section => {
        section.classList.add('opacity-0', 'translate-y-8', 'transition-all', 'duration-700');
        observer.observe(section);
});

// Effet de survol lumineux sur les cartes projets/services
const cards = document.querySelectorAll('.group');
cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
        });
        card.addEventListener('mouseleave', () => {
                card.style.removeProperty('--mouse-x');
                card.style.removeProperty('--mouse-y');
        });
});

// Menu mobile animé
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
                mobileMenu.classList.toggle('animate-slide-in');
        });
}

// Objets animés flottants (cercles SVG)
// function createFloatingObjects() {
//         const container = document.createElement('div');
//         container.className = 'fixed top-0 left-0 w-full h-full pointer-events-none z-0';
//         for (let i = 0; i < 8; i++) {
//                 const circle = document.createElement('div');
//                 circle.className = 'floating-circle';
//                 circle.style.left = `${Math.random() * 100}%`;
//                 circle.style.top = `${Math.random() * 100}%`;
//                 circle.style.width = circle.style.height = `${40 + Math.random() * 60}px`;
//                 circle.style.animationDuration = `${8 + Math.random() * 8}s`;
//                 container.appendChild(circle);
//         }
//         document.body.appendChild(container);
// }
// createFloatingObjects();

// Particules et lignes animées (effet constellation)
const canvas = document.getElementById('particles-bg');
if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        let mouse = { x: null, y: null };
        window.addEventListener('mousemove', e => {
                mouse.x = e.clientX;
                mouse.y = e.clientY;
        });
        window.addEventListener('resize', () => {
                width = window.innerWidth;
                height = window.innerHeight;
                canvas.width = width;
                canvas.height = height;
        });

        const PARTICLE_COUNT = Math.floor(width / 32);
        const particles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
                particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.7,
                        vy: (Math.random() - 0.5) * 0.7,
                        r: 1.2 + Math.random() * 1.8
                });
        }

        function drawParticles() {
                ctx.clearRect(0, 0, width, height);
                // Lignes entre particules proches
                for (let i = 0; i < particles.length; i++) {
                        for (let j = i + 1; j < particles.length; j++) {
                                const dx = particles[i].x - particles[j].x;
                                const dy = particles[i].y - particles[j].y;
                                const dist = Math.sqrt(dx * dx + dy * dy);
                                if (dist < 110) {
                                        ctx.save();
                                        ctx.globalAlpha = 0.13;
                                        ctx.strokeStyle = '#5A45FF';
                                        ctx.lineWidth = 1;
                                        ctx.beginPath();
                                        ctx.moveTo(particles[i].x, particles[i].y);
                                        ctx.lineTo(particles[j].x, particles[j].y);
                                        ctx.stroke();
                                        ctx.restore();
                                }
                        }
                }
                // Lignes vers la souris
                if (mouse.x && mouse.y) {
                        particles.forEach(p => {
                                const dx = p.x - mouse.x;
                                const dy = p.y - mouse.y;
                                const dist = Math.sqrt(dx * dx + dy * dy);
                                if (dist < 140) {
                                        ctx.save();
                                        ctx.globalAlpha = 0.18;
                                        ctx.strokeStyle = '#38bdf8';
                                        ctx.lineWidth = 1;
                                        ctx.beginPath();
                                        ctx.moveTo(p.x, p.y);
                                        ctx.lineTo(mouse.x, mouse.y);
                                        ctx.stroke();
                                        ctx.restore();
                                }
                        });
                }
                // Particules
                particles.forEach(p => {
                        ctx.save();
                        ctx.globalAlpha = 0.7;
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                        ctx.fillStyle = 'rgba(80,255,200,0.18)';
                        ctx.shadowColor = '#5A45FF';
                        ctx.shadowBlur = 8;
                        ctx.fill();
                        ctx.restore();
                });
        }

        function updateParticles() {
                for (let p of particles) {
                        p.x += p.vx;
                        p.y += p.vy;
                        if (p.x < 0 || p.x > width) p.vx *= -1;
                        if (p.y < 0 || p.y > height) p.vy *= -1;
                        // Effet de répulsion souris
                        if (mouse.x && mouse.y) {
                                const dx = p.x - mouse.x;
                                const dy = p.y - mouse.y;
                                const dist = Math.sqrt(dx * dx + dy * dy);
                                if (dist < 60) {
                                        p.vx += dx / dist * 0.09;
                                        p.vy += dy / dist * 0.09;
                                }
                        }
                        // Légère friction
                        p.vx *= 0.99;
                        p.vy *= 0.99;
                }
        }

        // Lignes animées (waves lumineuses)
        function drawWaves() {
                ctx.save();
                ctx.globalAlpha = 0.10;
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 1.5;
                const t = Date.now() * 0.001;
                for (let i = 0; i < 2; i++) {
                        ctx.beginPath();
                        for (let x = 0; x < width; x += 8) {
                                const y = height * (0.15 + 0.2 * i) + Math.sin(x * 0.01 + t * (1.2 + i * 0.5)) * 18;
                                ctx.lineTo(x, y);
                        }
                        ctx.stroke();
                }
                ctx.restore();
        }

        function animate() {
                drawParticles();
                drawWaves();
                updateParticles();
                requestAnimationFrame(animate);
        }
        animate();
}
