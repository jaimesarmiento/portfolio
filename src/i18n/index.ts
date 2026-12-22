// The site is published in English at / and in Spanish at /es/. Every component reads the
// language of the page it is rendered in (Astro.currentLocale) and picks its text from here.

export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** A piece of text written once per language. */
export type Localized<T = string> = Record<Locale, T>;

export const toLocale = (value: string | undefined): Locale =>
  locales.includes(value as Locale) ? (value as Locale) : defaultLocale;

/** Home page of each language. */
export const homePath: Localized = { en: '/', es: '/es/' };

/** Language tags for the HTML lang attribute, Open Graph and date formatting. */
export const langTag: Localized = { en: 'en', es: 'es' };
export const ogLocale: Localized = { en: 'en_US', es: 'es_PE' };

// Months are spelled out here rather than with Intl, so the build and every browser agree,
// and the Spanish abbreviations match the CV ("Sep 2020", not "sept. 2020").
const months: Localized<string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
};

/** Formats a YYYY-MM date as "Dec 2022", or "Dic 2022" in Spanish. */
export const formatMonth = (yearMonth: string, locale: Locale) => {
  const [year, month] = yearMonth.split('-');
  return `${months[locale][Number(month) - 1]} ${year}`;
};

const en = {
  skipLink: 'Skip to content',
  homeLabel: 'Jaime Sarmiento, home',
  mainNav: 'Main navigation',
  nav: { work: 'Work', experience: 'Experience', education: 'Education', contact: 'Contact' },
  letsTalk: 'Let’s talk',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  switchLanguage: { label: 'ES', name: 'Leer en español', lang: 'es' as Locale },

  heroTitle: ['I’m Jaime, a frontend developer who builds ', 'thoughtful', ' interfaces.'],
  heroLead: (city: string) =>
    `Seven years turning designs into accessible, reliable products with Vue, Nuxt and TypeScript, for remote teams at Globant, Intive and Oktana. Based in ${city}.`,
  contactMe: 'Contact me',
  downloadCv: 'Download CV',
  cvFormat: 'PDF, English',
  technologies: 'Technologies I work with',
  pauseAnimations: 'Pause animations',

  projectsEyebrow: 'Projects',
  workTitle: ['The work speaks louder than the ', 'CV.'],
  workNote:
    'Products I’m building end to end, from the interface to the database. Open a card for the details and the stack.',
  projectsRegion: 'Projects',
  previousProject: 'Previous project',
  nextProject: 'Next project',
  projectWord: 'Project',
  ofWord: 'of',
  moreOnGithub: 'More on GitHub',
  badges: { sample: 'Sample', live: 'Live demo', development: 'In development' },

  dialogClose: 'Close project details',
  viewDemo: 'View live demo',
  viewRepository: 'View repository',

  experienceEyebrow: 'Experience · keep scrolling',
  experienceTitle: ['Where I’ve ', 'worked.'],
  present: 'Present',
  at: 'at',
  technologiesAt: (company: string) => `Technologies at ${company}`,

  highlightsEyebrow: 'The numbers behind the work',
  highlightsTitle: ['Years of shipping, built for ', 'people.'],
  highlightsNote: 'From a local agency in Ilo to distributed product teams.',

  educationEyebrow: 'Education & learning',
  educationTitle: ['Still a ', 'student', ' of the craft.'],
  degree: 'Degree',
  courses: 'Courses & certifications',
  rightNow: 'Right now',
  languages: 'Languages',

  contactEyebrow: 'Contact',
  contactTitle: ['Let’s build something ', 'together.'],
  contactLead:
    'Have a role, a project or a question? Write to me and I’ll get back to you within a couple of working days.',
  basedIn: 'Based in',
  timeZone: 'Time zone',
  localTime: 'local time',
  availability: 'Availability',
  resume: 'Résumé',
  footer: (year: number, name: string) => `© ${year} ${name}. Built with Astro and CSS.`,
  backToTop: 'Back to top',
};

// Same keys as English; TypeScript flags any text missing from the translation.
const es: typeof en = {
  skipLink: 'Saltar al contenido',
  homeLabel: 'Jaime Sarmiento, inicio',
  mainNav: 'Navegación principal',
  nav: {
    work: 'Proyectos',
    experience: 'Experiencia',
    education: 'Formación',
    contact: 'Contacto',
  },
  letsTalk: 'Hablemos',
  menuOpen: 'Abrir menú',
  menuClose: 'Cerrar menú',
  switchLanguage: { label: 'EN', name: 'Read in English', lang: 'en' as Locale },

  heroTitle: ['Soy Jaime, desarrollador frontend que crea interfaces ', 'cuidadas', '.'],
  heroLead: (city: string) =>
    `Siete años convirtiendo diseños en productos accesibles y confiables con Vue, Nuxt y TypeScript, para equipos remotos en Globant, Intive y Oktana. Vivo en ${city}.`,
  contactMe: 'Contáctame',
  downloadCv: 'Descargar CV',
  cvFormat: 'PDF, español',
  technologies: 'Tecnologías con las que trabajo',
  pauseAnimations: 'Pausar animaciones',

  projectsEyebrow: 'Proyectos',
  workTitle: ['El trabajo dice más que el ', 'CV.'],
  workNote:
    'Productos que construyo de principio a fin, de la interfaz a la base de datos. Abre una tarjeta para ver los detalles y las tecnologías.',
  projectsRegion: 'Proyectos',
  previousProject: 'Proyecto anterior',
  nextProject: 'Proyecto siguiente',
  projectWord: 'Proyecto',
  ofWord: 'de',
  moreOnGithub: 'Más en GitHub',
  badges: { sample: 'Ejemplo', live: 'Demo en vivo', development: 'En desarrollo' },

  dialogClose: 'Cerrar detalles del proyecto',
  viewDemo: 'Ver demo en vivo',
  viewRepository: 'Ver repositorio',

  experienceEyebrow: 'Experiencia · sigue bajando',
  experienceTitle: ['Dónde he ', 'trabajado.'],
  present: 'Actualidad',
  at: 'en',
  technologiesAt: (company: string) => `Tecnologías en ${company}`,

  highlightsEyebrow: 'Las cifras detrás del trabajo',
  highlightsTitle: ['Años entregando software pensado para ', 'personas.'],
  highlightsNote: 'De una agencia local en Ilo a equipos de producto distribuidos.',

  educationEyebrow: 'Formación y aprendizaje',
  educationTitle: ['Siempre ', 'aprendiendo', ' el oficio.'],
  degree: 'Título',
  courses: 'Cursos y certificaciones',
  rightNow: 'Ahora mismo',
  languages: 'Idiomas',

  contactEyebrow: 'Contacto',
  contactTitle: ['Construyamos algo ', 'juntos.'],
  contactLead:
    '¿Tienes un puesto, un proyecto o una pregunta? Escríbeme y te responderé en un par de días hábiles.',
  basedIn: 'Ubicación',
  timeZone: 'Zona horaria',
  localTime: 'hora local',
  availability: 'Disponibilidad',
  resume: 'Currículum',
  footer: (year: number, name: string) => `© ${year} ${name}. Hecho con Astro y CSS.`,
  backToTop: 'Volver arriba',
};

/** Technology tags are names and stay as they are, except these generic ones. */
export const translateTag = (tag: string, locale: Locale) =>
  locale === 'es'
    ? ((
        {
          'Design systems': 'Sistemas de diseño',
          Accessibility: 'Accesibilidad',
          'Unit testing': 'Pruebas unitarias',
          'REST APIs': 'APIs REST',
        } as Record<string, string>
      )[tag] ?? tag)
    : tag;

export const getStrings = (locale: Locale) => ({ en, es })[locale];
