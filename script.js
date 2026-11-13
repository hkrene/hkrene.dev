// ——— i18n: English / French ———
const LANG_KEY = 'portfolio-lang';
const THEME_KEY = 'portfolio-theme';
const DEFAULT_LANG = 'en';
let currentTheme = 'dark';

const CV_FILES = {
  fr: { href: 'assets/cv/CV_HirwaRene_General_FR.pdf', name: 'CV_HirwaRene_General_FR.pdf' },
  en: { href: 'assets/cv/CV_HirwaRene_General_EN.pdf', name: 'CV_HirwaRene_General_EN.pdf' },
};

const translations = {
  fr: {
    navHome: 'Accueil',
    navAbout: 'À propos',
    navImpact: 'Impact',
    navExperience: 'Expérience',
    navSkills: 'Compétences',
    navProjects: 'Projets',
    navServices: 'Services',
    navContact: 'Contact',

    heroTitle: `Bonjour ! Je suis <span class="text-emerald-500">Hkrene</span><br /> Développeur <span class="text-amber-500">Fullstack</span> passionné`,
    heroIntro: 'Je conçois et développe des applications web & mobiles modernes en utilisant React, React Native, AdonisJS et TailwindCSS. Disponible pour vos projets, freelance ou collaborations techniques.',
    heroGithub: 'Mon GitHub',
    heroContact: 'Me contacter',
    cvDownload: 'Télécharger mon CV',
    cvDownloadAria: 'Télécharger mon CV au format PDF',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    themeToLight: 'Activer le thème clair',
    themeToDark: 'Activer le thème sombre',

    aboutTitle: 'À propos de moi',
    aboutImageAlt: 'Portrait de Hirwa René',
    aboutContent: `Passionné par la tech et l'innovation, je conçois des applications web & mobiles modernes, performantes et accessibles avec React, React Native, Next.js, AdonisJS et Tailwind CSS. J'aime transformer des idées en interfaces claires, du site vitrine à l'application mobile.<br /> <span class="text-amber-500">Basé en Afrique, ouvert à l'international.</span><br /> Je m'investis aussi dans l'éducation web3 et blockchain en Afrique francophone via <a href="https://coinlect.org" target="_blank" rel="noopener noreferrer" class="text-sky-400 hover:text-sky-300 underline">Coinlect</a>, dont je suis le fondateur, et je contribue à l'apprentissage des enfants avec <a href="https://giggleacademy.com" target="_blank" rel="noopener noreferrer" class="text-sky-400 hover:text-sky-300 underline">Giggle Academy</a>.`,

    impactTitle: 'Au-delà du code',
    impactIntro: "Le code n'est qu'un outil. Ce qui me motive, c'est de rendre la tech accessible, de l'éducation web3 en Afrique francophone à l'apprentissage des enfants.",
    impactWeb3Title: 'Web3 en Afrique francophone',
    impactWeb3Desc: "Fondateur de Coinlect, j'aide la communauté francophone à comprendre la blockchain et le web3 grâce à des contenus et formations simples, en français.",
    impactWeb3Tag1: 'Blockchain',
    impactWeb3Tag2: 'Web3',
    impactWeb3Tag3: 'Éducation',
    impactWeb3Tag4: 'Afrique francophone',
    impactVisitCoinlect: 'Découvrir Coinlect',
    impactGiggleTitle: 'Éducation des enfants',
    // TODO(Giggle Academy): replace with the exact role/activities once confirmed.
    impactGiggleDesc: "Avec Giggle Academy, je contribue à rendre un apprentissage de qualité accessible aux enfants.",
    impactGiggleTag1: 'Éducation',
    impactGiggleTag2: 'Enfants',
    impactGiggleTag3: 'Apprentissage',
    impactGiggleLink: 'Visiter le site',
    impactSeeExperience: 'Voir mon expérience',

    experienceTitle: 'Expérience',
    experienceIntro: 'Parcours, formations et engagements.',
    experienceFilterLabel: "Filtrer l'expérience par catégorie",
    filterAll: 'Tout',
    filterDeveloper: 'Développeur',
    filterTraining: 'Formation & Coaching',
    filterWeb3: 'Web3 & Communauté',
    filterChildren: "Éducation des enfants",
    filterEducation: 'Éducation',
    present: 'Présent',
    achievements: 'Réalisations',
    responsibilities: 'Responsabilités',
    audience: 'Public',
    topics: 'Sujets abordés',
    tools: 'Outils',
    mission: 'Mission',
    activities: 'Activités',
    qualification: 'Diplôme',
    showMore: 'Voir plus',
    showLess: 'Voir moins',
    experienceEmpty: 'Aucune expérience dans cette catégorie pour le moment.',
    comingSoon: 'Bientôt disponible',
    viewProject: 'Voir le projet',

    skillsTitle: 'Compétences',
    projectsTitle: 'Projets',
    projectCoinlectTitle: 'Coinlect Academy',
    projectCoinlectDesc: "Un espace d'apprentissage pour l'éducation web3 et blockchain en Afrique francophone, propulsé par Coinlect.",
    projectCoinlectAlt: 'Aperçu du projet Coinlect Academy',
    projectPauvinTitle: 'Pauvin Eats',
    projectPauvinDesc: 'Application mobile de commande et de livraison de repas pour le Katanga, en RDC.',
    projectPauvinAlt: "Aperçu de l'application mobile Pauvin Eats",
    projectJ26Title: 'J26 Multiservices',
    projectJ26Desc: "Agence d'assistance aux voyages et aux démarches administratives.",
    projectJ26Alt: 'Aperçu du site J26 Multiservices',
    project1Title: 'Dashboard Analytics',
    project1Desc: 'Tableau de bord interactif pour visualiser des données en temps réel, avec filtres avancés et animations.',
    project1Alt: 'Aperçu visuel du projet Dashboard Analytics',
    project2Title: 'App Mobile Santé',
    project2Desc: 'Application mobile pour le suivi de la santé, notifications personnalisées et synchronisation cloud.',
    project2Alt: 'Aperçu visuel du projet App Mobile Santé',
    project3Title: 'Portfolio Debora Kayembe',
    project3Desc: 'Portfolio personnel présentant le parcours et les réalisations de Debora Kayembe, avocate des droits humains, linguiste et militante politique, née au Congo.',
    project3Alt: 'Aperçu du portfolio de Debora Kayembe',
    project4Title: 'Mobile Services',
    project4Desc: 'Site web moderne et responsive pour un service de réparation téléphonique.',
    project4Alt: 'Aperçu du site Mobile Services',
    project5Title: 'Plateforme Freelance',
    project5Desc: 'Plateforme web pour mettre en relation freelances et clients, gestion de profils, messagerie et paiements sécurisés.',
    project5Alt: 'Aperçu visuel de la Plateforme Freelance',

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
    pageDescription: 'Portfolio de Hirwa René, développeur web et mobile fullstack basé à Lubumbashi, en RDC. React, React Native, AdonisJS et Tailwind CSS. Éducation web3 avec Coinlect.',
  },

  en: {
    navHome: 'Home',
    navAbout: 'About',
    navImpact: 'Impact',
    navExperience: 'Experience',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navServices: 'Services',
    navContact: 'Contact',

    heroTitle: `Hi! I'm <span class="text-emerald-500">Hkrene</span><br /> Passionate <span class="text-amber-500">Fullstack</span> Developer`,
    heroIntro: 'I design and build modern web & mobile applications using React, React Native, AdonisJS and TailwindCSS. Available for freelance work or technical collaborations.',
    heroGithub: 'My GitHub',
    heroContact: 'Contact me',
    cvDownload: 'Download my CV',
    cvDownloadAria: 'Download my CV as a PDF',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',

    aboutTitle: 'About me',
    aboutImageAlt: 'Portrait of Hirwa René',
    aboutContent: `Passionate about tech and innovation, I design modern, performant and accessible web & mobile applications with React, React Native, Next.js, AdonisJS and Tailwind CSS. I enjoy turning ideas into clear interfaces, from landing pages to mobile apps.<br /> <span class="text-amber-500">Based in Africa, open to international work.</span><br /> I'm also involved in web3 and blockchain education in Francophone Africa through <a href="https://coinlect.org" target="_blank" rel="noopener noreferrer" class="text-sky-400 hover:text-sky-300 underline">Coinlect</a>, which I founded, and I contribute to children's learning with <a href="https://giggleacademy.com" target="_blank" rel="noopener noreferrer" class="text-sky-400 hover:text-sky-300 underline">Giggle Academy</a>.`,

    impactTitle: 'Beyond code',
    impactIntro: "Code is just a tool. What drives me is making tech accessible, from web3 education in French-speaking Africa to children's learning.",
    impactWeb3Title: 'Web3 in francophone Africa',
    impactWeb3Desc: 'As founder of Coinlect, I help the French-speaking community understand blockchain and web3 through simple content and training in French.',
    impactWeb3Tag1: 'Blockchain',
    impactWeb3Tag2: 'Web3',
    impactWeb3Tag3: 'Education',
    impactWeb3Tag4: 'French-speaking Africa',
    impactVisitCoinlect: 'Discover Coinlect',
    impactGiggleTitle: "Children's education",
    // TODO(Giggle Academy): replace with the exact role/activities once confirmed.
    impactGiggleDesc: 'With Giggle Academy, I contribute to making quality learning accessible to children.',
    impactGiggleTag1: 'Education',
    impactGiggleTag2: 'Children',
    impactGiggleTag3: 'Learning',
    impactGiggleLink: 'Visit the site',
    impactSeeExperience: 'See my experience',

    experienceTitle: 'Experience',
    experienceIntro: 'Roles, training and community work.',
    experienceFilterLabel: 'Filter experience by category',
    filterAll: 'All',
    filterDeveloper: 'Developer',
    filterTraining: 'Training & Coaching',
    filterWeb3: 'Web3 & Community',
    filterChildren: "Children's education",
    filterEducation: 'Education',
    present: 'Present',
    achievements: 'Achievements',
    responsibilities: 'Responsibilities',
    audience: 'Audience',
    topics: 'Topics covered',
    tools: 'Tools',
    mission: 'Mission',
    activities: 'Activities',
    qualification: 'Qualification',
    showMore: 'Show more',
    showLess: 'Show less',
    experienceEmpty: 'No experience in this category yet.',
    comingSoon: 'Coming soon',
    viewProject: 'View project',

    skillsTitle: 'Skills',
    projectsTitle: 'Projects',
    projectCoinlectTitle: 'Coinlect Academy',
    projectCoinlectDesc: 'A learning space for web3 and blockchain education in Francophone Africa, powered by Coinlect.',
    projectCoinlectAlt: 'Preview of the Coinlect Academy project',
    projectPauvinTitle: 'Pauvin Eats',
    projectPauvinDesc: 'Food ordering and delivery mobile app for Katanga, DR Congo.',
    projectPauvinAlt: 'Preview of the Pauvin Eats mobile app',
    projectJ26Title: 'J26 Multiservices',
    projectJ26Desc: 'A travel and administrative assistance agency.',
    projectJ26Alt: 'Preview of the J26 Multiservices website',
    project1Title: 'Dashboard Analytics',
    project1Desc: 'Interactive dashboard to visualize real-time data with advanced filters and animations.',
    project1Alt: 'Preview image for the Dashboard Analytics project',
    project2Title: 'Health Mobile App',
    project2Desc: 'Mobile app for health tracking, personalized notifications and cloud sync.',
    project2Alt: 'Preview image for the Health Mobile App project',
    project3Title: 'Debora Kayembe Portfolio',
    project3Desc: 'Personal portfolio showcasing the journey and achievements of Debora Kayembe, a Congolese-born human rights lawyer, linguist, and political activist.',
    project3Alt: 'Preview of the Debora Kayembe portfolio website',
    project4Title: 'Mobile Services',
    project4Desc: 'Modern responsive website for a phone repair service.',
    project4Alt: 'Preview of the Mobile Services website',
    project5Title: 'Freelance Platform',
    project5Desc: 'Web platform connecting freelancers and clients, with profile management, messaging and secure payments.',
    project5Alt: 'Preview image for the Freelance Platform project',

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
    pageDescription: 'Portfolio of Hirwa René, a fullstack web and mobile developer based in Lubumbashi, DRC. React, React Native, AdonisJS and Tailwind CSS. Web3 education with Coinlect.',
  },
};

// ——— Experience data (confirmed facts only) ———
// TODO(Berakah): add the stack, deliverables and measurable achievements when confirmed.
// TODO(Digital Skills Trainer): add topics taught, audience and results when confirmed.
// TODO(Freelance): add other verified achievements/projects.
// TODO(Coinlect): add start date, audience size, events/courses and real numbers only.
// TODO(Giggle Academy): add role, dates, activities and the official link when confirmed.
const experiences = [
  {
    id: 'it-consultant-berakah',
    category: 'developer',
    start: '2026-01',
    end: '2026-03',
    tags: [],
    links: [],
    fr: {
      title: 'Consultant IT',
      org: 'Berakah Business',
      bullets: [
        "Développement du site web de l'entreprise.",
        'Développement commercial et prospection.',
      ],
    },
    en: {
      title: 'IT Consultant',
      org: 'Berakah Business',
      bullets: [
        'Website development for the company.',
        'Business development and prospecting.',
      ],
    },
  },
  {
    id: 'digital-skills-trainer',
    category: 'training',
    start: '2025-11',
    end: '2026-03',
    tags: [],
    links: [],
    fr: {
      title: 'Formateur en compétences numériques',
      org: 'TradeMark Africa & FEC Haut-Katanga',
      bullets: [],
    },
    en: {
      title: 'Digital Skills Trainer',
      org: 'TradeMark Africa & FEC Haut-Katanga',
      bullets: [],
    },
  },
  {
    id: 'assistant-coach-kadea',
    category: 'training',
    start: '2025-09',
    end: '2025-12',
    tags: ['Airtable', 'Support', 'Reporting'],
    links: [],
    fr: {
      title: 'Coach assistant',
      org: 'Kinshasa Digital Academy / Kadea',
      audience: 'Apprenants Kadea',
      tools: ['Airtable'],
      bullets: [
        'Accueil et assistance de premier niveau des apprenants, en présentiel et par téléphone.',
        'Gestion des appels, suivi des demandes et relances.',
        'Suivi administratif et reporting des apprenants avec Airtable.',
        'Assistance en face à face et accompagnement des étudiants.',
      ],
    },
    en: {
      title: 'Assistant Coach',
      org: 'Kinshasa Digital Academy / Kadea',
      audience: 'Kadea learners',
      tools: ['Airtable'],
      bullets: [
        'Front desk reception and first-line learner assistance, in person and by phone.',
        'Call handling, request tracking and follow-ups.',
        'Student management and follow-up reporting with Airtable.',
        'Face-to-face assistance and learner support.',
      ],
    },
  },
  {
    id: 'education-kadea',
    category: 'education',
    start: '2025',
    end: '2025',
    tags: [],
    links: [],
    fr: {
      school: 'Kadea Academy',
      qualification: 'Développement web — Bac+2 (qualification Simplon)',
      year: '2025',
    },
    en: {
      school: 'Kadea Academy',
      qualification: 'Web development — Bac+2 (Simplon qualification)',
      year: '2025',
    },
  },
  {
    id: 'education-institut-uhuru',
    category: 'education',
    start: '2023',
    end: '2023',
    tags: [],
    links: [],
    fr: {
      school: 'Institut Uhuru',
      qualification: "Diplôme d'État en Commerciale et Gestion",
      year: '2023',
    },
    en: {
      school: 'Institut Uhuru',
      qualification: 'State Diploma in Commerce and Management',
      year: '2023',
    },
  },
  {
    id: 'freelance-web-developer',
    category: 'developer',
    start: null,
    end: null,
    tags: ['React', 'Tailwind CSS', 'Netlify'],
    links: [
      {
        url: 'https://coinlect.org/',
        fr: 'Voir Coinlect Academy',
        en: 'View Coinlect Academy',
      },
      {
        url: 'https://j26-multiservices.com/',
        fr: 'Voir J26-Multiservices',
        en: 'View J26-Multiservices',
      },
    ],
    fr: {
      title: 'Développeur web fullstack',
      org: 'Projets freelance',
      bullets: [
        'Initiative d\'éducation blockchain et web3 pour l\'Afrique francophone, avec des contenus et formations en français..',
        'A travel and administration assistance agency.',
      ],
    },
    en: {
      title: 'Fullstack web developer',
      org: 'Freelance projects',
      bullets: [
        'Coinlect Academy: blockchain and web3 education initiative for French-speaking Africa.',
        'A travel and administration assistance agency.',
      ],
    },
  },
  {
    id: 'founder-coinlect',
    category: 'web3',
    start: null,
    end: null,
    tags: ['Blockchain', 'Web3', 'Éducation'],
    links: [
      {
        url: 'https://coinlect.org',
        fr: 'Visiter coinlect.org',
        en: 'Visit coinlect.org',
      },
    ],
    fr: {
      title: 'Coinlect / Coinlect Academy',
      role: 'Fondateur',
      mission: "Initiative d'éducation blockchain et web3 pour l'Afrique francophone, avec des contenus et formations en français.",
      audience: 'Communauté francophone',
    },
    en: {
      title: 'Coinlect / Coinlect Academy',
      role: 'Founder',
      mission: 'Blockchain and web3 education initiative for French-speaking Africa, with content and training in French.',
      audience: 'French-speaking community',
    },
  },
  {
    id: 'giggle-academy',
    category: 'children',
    start: null,
    end: null,
    tags: [],
    links: [],
    fr: {
      org: 'Giggle Academy',
      summary: "Contribution à l'accès à un apprentissage de qualité pour les enfants.",
      bullets: [],
    },
    en: {
      org: 'Giggle Academy',
      summary: 'Contribution to quality learning access for children.',
      bullets: [],
    },
  },
];

const CATEGORY_LABEL_KEYS = {
  developer: 'filterDeveloper',
  training: 'filterTraining',
  web3: 'filterWeb3',
  children: 'filterChildren',
  education: 'filterEducation',
};

let currentLang = DEFAULT_LANG;
let currentExperienceFilter = 'all';
const expandedExperiences = new Set();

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

// ——— Theme (dark by default, light overrides) ———
function getStoredTheme() {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch (_) {}
  return null;
}

function getSystemTheme() {
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
}

function setStoredTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (_) {}
}

function updateThemeControls(t) {
  const strings = t || translations[currentLang] || translations[DEFAULT_LANG];
  const isLight = currentTheme === 'light';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', isLight ? '#f4f4f5' : '#18181b');
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(isLight));
    btn.setAttribute('aria-label', isLight ? strings.themeToDark : strings.themeToLight);
    btn.setAttribute('title', isLight ? strings.themeToDark : strings.themeToLight);
  });
}

function applyTheme(theme) {
  currentTheme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.classList.toggle('light', currentTheme === 'light');
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeControls();
}

function initTheme() {
  applyTheme(getStoredTheme() || getSystemTheme());

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(currentTheme === 'light' ? 'dark' : 'light');
      setStoredTheme(currentTheme);
    });
  });

  if (window.matchMedia) {
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (event) => {
      // Only follow the system while the visitor has not picked a theme.
      if (!getStoredTheme()) applyTheme(event.matches ? 'light' : 'dark');
    };
    if (media.addEventListener) media.addEventListener('change', onChange);
    else if (media.addListener) media.addListener(onChange);
  }
}

function updateCvLinks(lang) {
  const file = CV_FILES[lang] || CV_FILES[DEFAULT_LANG];
  const t = translations[lang] || translations[DEFAULT_LANG];
  document.querySelectorAll('[data-cv-link]').forEach((link) => {
    link.setAttribute('href', file.href);
    link.setAttribute('download', file.name);
    link.setAttribute('aria-label', t.cvDownloadAria);
  });
}

function updateMeta(t, lang) {
  const description = document.querySelector('meta[name="description"]');
  if (description && t.pageDescription) description.setAttribute('content', t.pageDescription);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle && t.pageTitle) ogTitle.setAttribute('content', t.pageTitle);
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription && t.pageDescription) ogDescription.setAttribute('content', t.pageDescription);
  const ogLocale = document.querySelector('meta[property="og:locale"]');
  if (ogLocale) ogLocale.setAttribute('content', lang === 'fr' ? 'fr_FR' : 'en_US');

  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle && t.pageTitle) twitterTitle.setAttribute('content', t.pageTitle);
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (twitterDescription && t.pageDescription) twitterDescription.setAttribute('content', t.pageDescription);
}

function applyLanguage(lang) {
  const t = translations[lang] || translations[DEFAULT_LANG];
  if (!t) return;

  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;
  if (t.pageTitle) document.title = t.pageTitle;
  updateMeta(t, lang);

  const year = new Date().getFullYear();
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (t[key] != null) {
      el.textContent = String(t[key]).replace(/\{year\}/g, year);
    }
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key] != null) el.innerHTML = t[key];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.getAttribute('data-i18n-alt');
    if (t[key] != null) el.setAttribute('alt', t[key]);
  });

  updateCvLinks(lang);

  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    const value = btn.getAttribute('data-lang-value');
    const active = value === lang;
    btn.classList.toggle('text-amber-500', active);
    btn.classList.toggle('font-semibold', active);
    btn.classList.toggle('text-zinc-400', !active);
    btn.setAttribute('aria-pressed', String(active));
  });

  updateThemeControls(t);

  const menuToggle = document.getElementById('menu-toggle');
  if (menuToggle) {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-label', expanded ? t.closeMenu : t.openMenu);
  }

  const tablist = document.querySelector('[data-experience-tablist]');
  if (tablist) tablist.setAttribute('aria-label', t.experienceFilterLabel);

  renderExperiences(lang);
}

function initLanguageToggle() {
  applyLanguage(getStoredLang());
  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      const target = event.currentTarget.getAttribute('data-lang-value');
      if (target === 'en' || target === 'fr') {
        setStoredLang(target);
        applyLanguage(target);
      }
    });
  });
}

// ——— Experience rendering ———
function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function formatPeriod(item, t, lang) {
  const format = (value) => {
    if (!value) return null;
    if (/^\d{4}$/.test(value)) return value;
    const parts = value.split('-');
    const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, 1));
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(date);
  };

  const start = format(item.start);
  const end = item.end ? format(item.end) : (item.current ? t.present : null);
  if (start && end) return `${start} — ${end}`;
  return start || end || null;
}

function appendLabeledText(card, label, value) {
  if (!value) return;
  const p = createEl('p', 'experience-detail');
  p.appendChild(createEl('span', 'experience-detail-label', `${label} : `));
  p.appendChild(document.createTextNode(value));
  card.appendChild(p);
}

function appendBullets(card, bullets, label, itemId, t) {
  if (!bullets || bullets.length === 0) return;
  card.appendChild(createEl('p', 'experience-label', label));

  const list = createEl('ul', 'experience-bullets');
  const expanded = expandedExperiences.has(itemId);
  const visible = expanded ? bullets : bullets.slice(0, 3);
  visible.forEach((bullet) => list.appendChild(createEl('li', null, bullet)));
  card.appendChild(list);

  if (bullets.length > 3) {
    const button = createEl('button', 'experience-toggle', expanded ? t.showLess : t.showMore);
    button.type = 'button';
    button.setAttribute('aria-expanded', String(expanded));
    button.addEventListener('click', () => {
      if (expandedExperiences.has(itemId)) expandedExperiences.delete(itemId);
      else expandedExperiences.add(itemId);
      renderExperiences(currentLang);
    });
    card.appendChild(button);
  }
}

function appendTags(card, tags) {
  if (!tags || tags.length === 0) return;
  const wrap = createEl('div', 'experience-chips');
  tags.forEach((tag) => wrap.appendChild(createEl('span', 'experience-chip', tag)));
  card.appendChild(wrap);
}

function appendLinks(card, links, lang) {
  if (!links || links.length === 0) return;
  const wrap = createEl('div', 'experience-links');
  links.forEach((link) => {
    const anchor = createEl('a', 'experience-link');
    anchor.href = link.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.appendChild(document.createTextNode(link[lang] || link.fr || link.url));
    const icon = createEl('i', 'bi bi-box-arrow-up-right');
    icon.setAttribute('aria-hidden', 'true');
    anchor.appendChild(icon);
    wrap.appendChild(anchor);
  });
  card.appendChild(wrap);
}

function createExperienceCard(item, t, lang) {
  const data = item[lang] || item.fr;
  const card = createEl('article', 'experience-card');
  card.dataset.category = item.category;

  const head = createEl('div', 'experience-head');
  head.appendChild(createEl('span', 'experience-category', t[CATEGORY_LABEL_KEYS[item.category]]));
  const title = data.title || data.org || data.school;
  if (title) head.appendChild(createEl('h3', 'experience-title', title));
  card.appendChild(head);

  if (item.category === 'education') {
    if (data.school && data.school !== title) card.appendChild(createEl('p', 'experience-org', data.school));
    appendLabeledText(card, t.qualification, data.qualification);
    if (data.year) card.appendChild(createEl('p', 'experience-period', data.year));
    return card;
  }

  if (data.org && data.org !== title) card.appendChild(createEl('p', 'experience-org', data.org));
  if (data.role) card.appendChild(createEl('p', 'experience-role', data.role));

  const period = formatPeriod(item, t, lang);
  if (period) card.appendChild(createEl('p', 'experience-period', period));

  appendLabeledText(card, t.audience, data.audience);
  appendLabeledText(card, t.topics, data.topics ? data.topics.join(', ') : null);
  appendLabeledText(card, t.tools, data.tools ? data.tools.join(', ') : null);
  appendLabeledText(card, t.mission, data.mission);
  if (data.summary) card.appendChild(createEl('p', 'experience-summary', data.summary));

  let bulletLabel = t.achievements;
  if (item.category === 'training') bulletLabel = t.responsibilities;
  if (item.category === 'children') bulletLabel = t.activities;
  appendBullets(card, data.bullets, bulletLabel, item.id, t);

  appendTags(card, item.tags);
  appendLinks(card, item.links, lang);
  return card;
}

function compareExperiences(a, b) {
  const aKey = a.end || a.start || '';
  const bKey = b.end || b.start || '';
  if (aKey !== bKey) return bKey.localeCompare(aKey);
  const aStart = a.start || '';
  const bStart = b.start || '';
  if (aStart !== bStart) return bStart.localeCompare(aStart);
  return 0;
}

function renderExperiences(lang) {
  const panel = document.getElementById('experience-panel');
  if (!panel) return;
  const t = translations[lang] || translations[DEFAULT_LANG];

  const items = experiences
    .filter((item) => currentExperienceFilter === 'all' || item.category === currentExperienceFilter)
    .sort(compareExperiences);

  panel.replaceChildren();

  if (items.length === 0) {
    panel.appendChild(createEl('p', 'experience-empty', t.experienceEmpty));
    return;
  }

  const timeline = createEl('ol', 'experience-timeline');
  items.forEach((item) => {
    const listItem = createEl('li', 'experience-item');
    listItem.appendChild(createEl('span', 'experience-dot'));
    listItem.appendChild(createExperienceCard(item, t, lang));
    timeline.appendChild(listItem);
  });
  panel.appendChild(timeline);
}

function getExperienceTabs() {
  return Array.from(document.querySelectorAll('[data-filter]'));
}

function setExperienceFilter(filter) {
  currentExperienceFilter = filter;
  const tabs = getExperienceTabs();
  let activeTab = null;
  tabs.forEach((tab) => {
    const active = tab.dataset.filter === filter;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    if (active) activeTab = tab;
  });
  const panel = document.getElementById('experience-panel');
  if (panel && activeTab) panel.setAttribute('aria-labelledby', activeTab.id);
  renderExperiences(currentLang);
}

function initExperienceFilters() {
  const tabs = getExperienceTabs();
  if (tabs.length === 0) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => setExperienceFilter(tab.dataset.filter));
  });

  const tablist = document.querySelector('[data-experience-tablist]');
  if (tablist) {
    tablist.addEventListener('keydown', (event) => {
      const currentTabs = getExperienceTabs();
      const index = currentTabs.indexOf(document.activeElement);
      if (index === -1) return;

      let nextIndex = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % currentTabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + currentTabs.length) % currentTabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = currentTabs.length - 1;
      if (nextIndex == null) return;

      event.preventDefault();
      setExperienceFilter(currentTabs[nextIndex].dataset.filter);
      currentTabs[nextIndex].focus();
    });
  }

  setExperienceFilter('all');
}

function initImpactLinks() {
  document.querySelectorAll('[data-experience-filter]').forEach((link) => {
    link.addEventListener('click', () => {
      const filter = link.getAttribute('data-experience-filter');
      if (filter) setExperienceFilter(filter);
    });
  });
}

// ——— Scroll reveal ———
function initScrollReveal() {
  const sections = document.querySelectorAll('main section');
  if (sections.length === 0) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    sections.forEach((section) => section.classList.add('animate-fade-in'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('animate-fade-in');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });

  sections.forEach((section) => {
    section.classList.add('reveal');
    observer.observe(section);
  });
}

// ——— Mobile menu ———
function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  const t = () => translations[currentLang] || translations[DEFAULT_LANG];

  const setOpen = (open) => {
    menu.classList.toggle('hidden', !open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? t().closeMenu : t().openMenu);
  };

  setOpen(false);

  toggle.addEventListener('click', () => {
    setOpen(menu.classList.contains('hidden'));
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.classList.contains('hidden')) {
      setOpen(false);
      toggle.focus();
    }
  });

  const desktop = window.matchMedia('(min-width: 768px)');
  const handleDesktop = (event) => {
    if (event.matches) setOpen(false);
  };
  if (desktop.addEventListener) desktop.addEventListener('change', handleDesktop);
  else desktop.addListener(handleDesktop);
}

// ——— Hover glow (hover-capable devices only) ———
function initHoverGlow() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll('.group').forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
    });
    card.addEventListener('mouseleave', () => {
      card.style.removeProperty('--mouse-x');
      card.style.removeProperty('--mouse-y');
    });
  });
}

// ——— Particles ———
function initParticles() {
  const canvas = document.getElementById('particles-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (reducedMotion.matches) {
    canvas.style.display = 'none';
    return;
  }

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = window.innerWidth;
  let height = window.innerHeight;
  let particles = [];
  let mouse = { x: null, y: null, active: false };
  let rafId = null;
  let resizeTimer = null;
  let useShadow = false;

  const getCount = (w) => {
    if (w < 480) return Math.max(14, Math.min(24, Math.floor(w / 20)));
    if (w < 768) return Math.max(20, Math.min(36, Math.floor(w / 22)));
    return Math.max(30, Math.min(90, Math.floor(w / 28)));
  };

  const updateQuality = () => {
    const lowEnd = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
    useShadow = width >= 768 && !lowEnd;
  };

  const setCanvasSize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    updateQuality();
  };

  const createParticles = (count) => {
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: 1 + Math.random() * 1.6,
    }));
  };

  const clampParticles = () => {
    particles.forEach((particle) => {
      particle.x = Math.min(Math.max(particle.x, 0), width);
      particle.y = Math.min(Math.max(particle.y, 0), height);
    });
  };

  const clearPointer = () => {
    mouse.active = false;
    mouse.x = null;
    mouse.y = null;
  };

  const onPointerMove = (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    mouse.active = true;
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const maxDistance = width < 768 ? 90 : 120;

    ctx.save();
    ctx.strokeStyle = '#5A45FF';
    ctx.globalAlpha = 0.13;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < maxDistance) {
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
        }
      }
    }
    ctx.stroke();
    ctx.restore();

    if (mouse.active && mouse.x !== null && mouse.y !== null) {
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.globalAlpha = 0.18;
      ctx.lineWidth = 1;
      ctx.beginPath();
      particles.forEach((particle) => {
        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < 140) {
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(mouse.x, mouse.y);
        }
      });
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.fillStyle = 'rgba(80,255,200,0.55)';
    if (useShadow) {
      ctx.shadowColor = '#5A45FF';
      ctx.shadowBlur = 8;
    }
    ctx.beginPath();
    particles.forEach((particle) => {
      ctx.moveTo(particle.x + particle.r, particle.y);
      ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    });
    ctx.fill();
    ctx.restore();

    const time = performance.now() * 0.001;
    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 2; i += 1) {
      ctx.beginPath();
      for (let x = 0; x <= width; x += 12) {
        const y = height * (0.15 + 0.2 * i) + Math.sin(x * 0.01 + time * (1.2 + i * 0.5)) * 18;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  };

  const update = () => {
    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x <= 0 || particle.x >= width) {
        particle.vx *= -1;
        particle.x = Math.min(Math.max(particle.x, 0), width);
      }
      if (particle.y <= 0 || particle.y >= height) {
        particle.vy *= -1;
        particle.y = Math.min(Math.max(particle.y, 0), height);
      }

      if (mouse.active && mouse.x !== null && mouse.y !== null) {
        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < 60) {
          particle.vx += (dx / distance) * 0.08;
          particle.vy += (dy / distance) * 0.08;
        }
      }

      particle.vx = Math.max(-0.9, Math.min(0.9, particle.vx));
      particle.vy = Math.max(-0.9, Math.min(0.9, particle.vy));
    });
  };

  const frame = () => {
    draw();
    update();
    rafId = requestAnimationFrame(frame);
  };

  const start = () => {
    if (rafId !== null || document.hidden) return;
    rafId = requestAnimationFrame(frame);
  };

  const stop = () => {
    if (rafId === null) return;
    cancelAnimationFrame(rafId);
    rafId = null;
  };

  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      if (nextWidth === width && nextHeight === height) return;

      const widthChanged = nextWidth !== width;
      setCanvasSize();

      if (widthChanged) createParticles(getCount(width));
      else clampParticles();
    }, 150);
  };

  setCanvasSize();
  createParticles(getCount(width));

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerMove, { passive: true });
  window.addEventListener('pointerup', clearPointer, { passive: true });
  window.addEventListener('pointercancel', clearPointer, { passive: true });
  window.addEventListener('pointerleave', clearPointer, { passive: true });
  window.addEventListener('blur', clearPointer);
  window.addEventListener('resize', onResize);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  const handleReducedMotion = (event) => {
    if (event.matches) {
      stop();
      canvas.style.display = 'none';
    } else {
      canvas.style.display = 'block';
      setCanvasSize();
      createParticles(getCount(width));
      start();
    }
  };
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', handleReducedMotion);
  else reducedMotion.addListener(handleReducedMotion);

  start();
}

// ——— Init ———
function init() {
  initTheme();
  initLanguageToggle();
  initMobileMenu();
  initExperienceFilters();
  initImpactLinks();
  initScrollReveal();
  initHoverGlow();
  initParticles();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
