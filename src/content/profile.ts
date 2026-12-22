import type { Localized } from '../i18n';

export const profile = {
  name: 'Jaime Sarmiento',
  // Full legal name, as on the CV. With the alternate names below, it helps search engines tie
  // searches such as "Jaime Romario Sarmiento" or "Romario Sarmiento" to this site.
  fullName: 'Jaime Romario Sarmiento Condori',
  alternateNames: [
    'Jaime Romario Sarmiento Condori',
    'Jaime Romario Sarmiento',
    'Romario Sarmiento',
  ],
  firstName: 'Jaime',
  role: { en: 'Frontend developer', es: 'Desarrollador frontend' } as Localized,
  email: 'hello@jaimesarmiento.dev',
  github: 'https://github.com/jaimesarmiento',
  linkedin: 'https://www.linkedin.com/in/jaimesarmientodev/',
  city: { en: 'Ilo, Peru', es: 'Ilo, Perú' } as Localized,
  timeZone: 'America/Lima',
  timeZoneLabel: 'PET, UTC−5',
  cv: { en: '/Jaime_Sarmiento_CV_EN_2026.pdf', es: '/Jaime_Sarmiento_CV_ES_2026.pdf' } as Localized,
  // Short status for the hero chip; the contact card adds the detail.
  availability: {
    en: 'Open to frontend roles',
    es: 'Disponible para puestos frontend',
  } as Localized,
  availabilityDetail: {
    en: 'Full-time or part-time, remote',
    es: 'Tiempo completo o parcial, remoto',
  } as Localized,
};

export interface Job {
  company: string;
  /** Job titles stay as the companies wrote them, in English. */
  role: string;
  /** YYYY-MM; the page formats it per language. */
  start: string;
  end: string | null;
  location: Localized;
  summary: Localized;
  highlights: Localized<string[]>;
  tags: string[];
}

const remote: Localized = { en: 'Remote', es: 'Remoto' };

export const experience: Job[] = [
  {
    company: 'Globant',
    role: 'Web UI Developer',
    start: '2024-05',
    end: null,
    location: remote,
    summary: {
      en: 'Vue 3 features for a large product built on microfrontends and a design system.',
      es: 'Funcionalidades en Vue 3 para un producto grande basado en microfrontends y un sistema de diseño.',
    },
    highlights: {
      en: [
        'Developed and deployed Vue 3 features to improve user experience and accessibility.',
        'Implemented unit tests and analytics tracking.',
        'Managed application releases and deployment cycles.',
        'Supported new-hire onboarding through pair programming.',
      ],
      es: [
        'Desarrollé y desplegué funcionalidades en Vue 3 para mejorar la experiencia de usuario y la accesibilidad.',
        'Implementé pruebas unitarias y seguimiento analítico.',
        'Gestioné lanzamientos de aplicaciones y ciclos de despliegue.',
        'Apoyé la incorporación de nuevos integrantes con programación en pareja.',
      ],
    },
    tags: ['Vue 3', 'Microfrontends', 'Design systems'],
  },
  {
    company: 'Intive',
    role: 'Software Developer',
    start: '2022-12',
    end: '2023-12',
    location: remote,
    summary: {
      en: 'Nuxt.js features and the migration of a codebase from Vue 2 to Vue 3.',
      es: 'Funcionalidades en Nuxt.js y la migración de un código de Vue 2 a Vue 3.',
    },
    highlights: {
      en: [
        'Delivered Nuxt.js features with unit tests in Jest.',
        'Led migration efforts from Vue 2 to Vue 3.',
        'Configured CI/CD pipelines and managed releases with Azure DevOps.',
      ],
      es: [
        'Desarrollé funcionalidades en Nuxt.js con pruebas unitarias en Jest.',
        'Lideré la migración de Vue 2 a Vue 3.',
        'Configuré pipelines de CI/CD y gestioné lanzamientos con Azure DevOps.',
      ],
    },
    tags: ['Nuxt.js', 'Jest', 'Azure DevOps'],
  },
  {
    company: 'Globant',
    role: 'Web UI Developer',
    start: '2021-11',
    end: '2022-11',
    location: remote,
    summary: {
      en: 'Content delivery through Contentful and custom Node.js REST APIs.',
      es: 'Entrega de contenido con Contentful y APIs REST propias en Node.js.',
    },
    highlights: {
      en: [
        'Integrated Contentful CMS with custom Node.js REST APIs.',
        'Mentored team members and helped solve development challenges.',
      ],
      es: [
        'Integré Contentful CMS con APIs REST propias en Node.js.',
        'Fui mentor de compañeros y ayudé a resolver retos de desarrollo.',
      ],
    },
    tags: ['Contentful', 'Node.js', 'REST APIs'],
  },
  {
    company: 'Oktana',
    role: 'Software Engineer',
    start: '2020-09',
    end: '2021-10',
    location: remote,
    summary: {
      en: 'Salesforce development with Lightning Web Components, Apex and React tooling.',
      es: 'Desarrollo en Salesforce con Lightning Web Components, Apex y herramientas en React.',
    },
    highlights: {
      en: [
        'Developed Lightning Web Components and Apex services, querying data with SOQL.',
        'Contributed to a React and JSforce app that generated demo data for reports.',
      ],
      es: [
        'Desarrollé Lightning Web Components y servicios Apex, con consultas SOQL.',
        'Contribuí a una aplicación en React y JSforce que generaba datos de demostración para reportes.',
      ],
    },
    tags: ['Salesforce', 'React', 'JavaScript'],
  },
  {
    company: 'Innovahora',
    role: 'Full-Stack Web Developer',
    start: '2019-09',
    end: '2020-08',
    location: { en: 'Ilo, Peru', es: 'Ilo, Perú' },
    summary: {
      en: 'Online stores, website maintenance and backend work for local clients.',
      es: 'Tiendas online, mantenimiento de sitios web y desarrollo backend para clientes locales.',
    },
    highlights: {
      en: [
        'Built online stores with Vue and jQuery from Photoshop designs.',
        'Developed Python features and PHP REST APIs, modeled SQL databases.',
      ],
      es: [
        'Construí tiendas online con Vue y jQuery a partir de diseños de Photoshop.',
        'Desarrollé funcionalidades en Python y APIs REST en PHP, y modelé bases de datos SQL.',
      ],
    },
    tags: ['Vue', 'PHP', 'Python', 'SQL'],
  },
];

export const highlights: { value: string; label: Localized; tone: string }[] = [
  {
    value: '7+',
    label: { en: 'Years building for the web', es: 'Años desarrollando para la web' },
    tone: 'blue',
  },
  {
    value: '4',
    label: {
      en: 'Companies, from agency to global teams',
      es: 'Empresas, de una agencia a equipos globales',
    },
    tone: 'yellow',
  },
  {
    value: '6+',
    label: { en: 'Years working fully remote', es: 'Años trabajando en remoto' },
    tone: 'green',
  },
  {
    value: '3',
    label: { en: 'Personal products in progress', es: 'Productos propios en desarrollo' },
    tone: 'coral',
  },
];

export const stack = [
  'Vue 3',
  'Nuxt.js',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Express',
  'PostgreSQL',
  'Jest',
  'Azure DevOps',
  'Docker',
  'AWS',
];

export const education = {
  degree: {
    en: "Bachelor's degree in Systems Engineering and Informatics",
    es: 'Bachiller en Ingeniería de Sistemas e Informática',
  } as Localized,
  school: 'Universidad Nacional de Moquegua',
  period: '2015 — 2019',
  location: { en: 'Ilo, Peru', es: 'Ilo, Perú' } as Localized,
};

export interface Course {
  title: string;
  issuer: string;
  /** Issue date as YYYY-MM, rendered as "Jun 2021" or "Jun 2021" per language. */
  issued: string;
  /** Language of the title when it is not English; titles are never translated. */
  lang?: 'es';
}

// From LinkedIn, newest first.
export const courses: Course[] = [
  {
    title: 'Scrum Fundamentals Certified (SFC)',
    issuer: 'VMEdu',
    issued: '2021-07',
  },
  {
    title: 'Salesforce Certified JavaScript Developer I',
    issuer: 'Salesforce',
    issued: '2021-06',
  },
  {
    title: 'Salesforce Certified Platform Developer I',
    issuer: 'Salesforce',
    issued: '2021-04',
  },
  {
    title: 'Desarrollo Web Full Stack',
    issuer: 'TECSUP',
    issued: '2021-01',
    lang: 'es',
  },
];

export const languages: { name: Localized; level: Localized }[] = [
  { name: { en: 'Spanish', es: 'Español' }, level: { en: 'Native', es: 'Nativo' } },
  {
    name: { en: 'English', es: 'Inglés' },
    level: { en: 'Upper intermediate', es: 'Intermedio alto' },
  },
];

export const learning: Localized<string[]> = {
  en: [
    'Building Inti Reserve, online booking and returning customers for barbershops and beauty salons in Peru.',
    'Building Ranti Store, a technology e-commerce site with Nuxt, Supabase and Cloudflare Workers.',
    'Growing Chapa11, football mini-games with Next.js, Express and PostgreSQL.',
    'Using AI-assisted programming in day-to-day work.',
  ],
  es: [
    'Construyendo Inti Reserve, reservas online y clientes recurrentes para barberías y salones de belleza en Perú.',
    'Construyendo Ranti Store, un e-commerce de tecnología con Nuxt, Supabase y Cloudflare Workers.',
    'Haciendo crecer Chapa11, minijuegos de fútbol con Next.js, Express y PostgreSQL.',
    'Usando programación asistida por IA en el día a día.',
  ],
};
