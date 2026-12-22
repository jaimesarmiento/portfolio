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
      en: 'Lit for a banking client today, after Vue 3 for a retail client. Both on microfrontends and design systems.',
      es: 'Hoy, Lit para un cliente de banca; antes, Vue 3 para uno de retail. Ambos con microfrontends y sistemas de diseño.',
    },
    highlights: {
      en: [
        'Banking, current project: migrate components from Polymer to Lit and build new features on a microfrontend platform, including a hybrid app.',
        'Banking: cover the work with unit and end-to-end tests, care for accessibility and reuse the client’s design system.',
        'Retail: helped migrate sections of the product detail page from Vue 2 to Vue 3, from Options API to Composition API and from Vuex to Pinia.',
        'Retail: released versions of the product page module and integrated them into the microfrontend orchestrator.',
        'Retail: worked with TDD, BEM and design system components under strict accessibility requirements.',
        'Work in Scrum with designers, testers, product owners and Scrum Masters in Argentina, Colombia and Peru, and present the features I work on in the monthly release demos for the bank’s teams and leadership.',
        'Added analytics tracking, joined on-call rotations monitoring production with Datadog, and supported new hires through pair programming.',
      ],
      es: [
        'Banca, proyecto actual: migro componentes de Polymer a Lit y desarrollo nuevas funcionalidades en una plataforma de microfrontends, incluida una aplicación híbrida.',
        'Banca: cubro el trabajo con pruebas unitarias y end-to-end, cuido la accesibilidad y reutilizo el sistema de diseño del cliente.',
        'Retail: ayudé a migrar secciones de la página de detalle de producto de Vue 2 a Vue 3, de Options API a Composition API y de Vuex a Pinia.',
        'Retail: publiqué versiones del módulo de la página de producto y las integré en el orquestador de microfrontends.',
        'Retail: trabajé con TDD, BEM y componentes del sistema de diseño, con requisitos estrictos de accesibilidad.',
        'Trabajo en Scrum con diseñadores, testers, product owners y Scrum Masters de Argentina, Colombia y Perú, y presento las funcionalidades en las que participo en las demos de cada versión mensual, ante equipos y líderes del banco.',
        'Implementé seguimiento analítico, participé en guardias monitoreando producción con Datadog y apoyé a nuevos integrantes con programación en pareja.',
      ],
    },
    tags: ['Lit', 'Polymer', 'Vue 3', 'Pinia', 'Microfrontends', 'Design systems', 'Datadog'],
  },
  {
    company: 'Intive',
    role: 'Software Developer',
    start: '2022-12',
    end: '2023-12',
    location: remote,
    summary: {
      en: 'Property management software for condominiums and apartment buildings, built with Vue, Nuxt.js and Node.js.',
      es: 'Software de gestión para condominios y edificios de departamentos, con Vue, Nuxt.js y Node.js.',
    },
    highlights: {
      en: [
        'Maintained and extended the Vue and Nuxt.js app that residents and managers use for complaints, guests, deliveries and announcements, with unit tests in Jest.',
        'Worked on the new reports module and presented it to the team.',
        'Contributed to the migration from Vue 2 to Vue 3.',
        'Handled releases through CI/CD in Azure DevOps, for a US company with teammates in Argentina, Ecuador and Peru.',
      ],
      es: [
        'Mantuve y amplié la aplicación en Vue y Nuxt.js para gestionar quejas, huéspedes, encargos y comunicados de los vecinos, con pruebas unitarias en Jest.',
        'Trabajé en el nuevo módulo de reportes y lo presenté al equipo.',
        'Participé en la migración de Vue 2 a Vue 3.',
        'Me encargué de lanzamientos con CI/CD en Azure DevOps, para una empresa de Estados Unidos y con compañeros de Argentina, Ecuador y Perú.',
      ],
    },
    tags: ['Vue', 'Nuxt.js', 'Jest', 'Azure DevOps'],
  },
  {
    company: 'Globant',
    role: 'Web UI Developer',
    start: '2021-11',
    end: '2022-11',
    location: remote,
    summary: {
      en: 'Tax preparation and filing software for a fintech client, including its marketing site.',
      es: 'Software de preparación y declaración de impuestos para un cliente fintech, incluido su sitio web comercial.',
    },
    highlights: {
      en: [
        'Built Vue 3 features for the marketing site, with plans, resources and help pages that the marketing team edits and previews in Contentful, integrated through Node.js.',
        'Improved accessibility, wrote unit tests and helped with small migrations from Vue 2 to Vue 3 and from Options API to Composition API.',
        'Mentored a more junior teammate.',
      ],
      es: [
        'Desarrollé funcionalidades en Vue 3 para el sitio web, con páginas de planes, recursos y ayuda que el equipo de marketing edita y previsualiza en Contentful, integrado mediante Node.js.',
        'Mejoré la accesibilidad, escribí pruebas unitarias y ayudé en pequeñas migraciones de Vue 2 a Vue 3 y de Options API a Composition API.',
        'Fui mentor de una persona más junior del equipo.',
      ],
    },
    tags: ['Vue 3', 'Contentful', 'Node.js', 'Accessibility', 'Unit testing'],
  },
  {
    company: 'Oktana',
    role: 'Software Engineer',
    start: '2020-09',
    end: '2021-10',
    location: remote,
    summary: {
      en: 'A tool for a small Salesforce team that made report demos easier, plus development inside the CRM.',
      es: 'Una herramienta para facilitar las demos de reportes en Salesforce, en un equipo pequeño, y desarrollo dentro del CRM.',
    },
    highlights: {
      en: [
        'Built most of the interface of an app that generates test data for Salesforce report charts, with React, Tailwind CSS and Context API.',
        'Worked on its Node.js and Express endpoints, which connect to Salesforce through JSforce and keep sessions in Redis. One Heroku deployment served both the API and the frontend.',
        'Developed Lightning Web Components and Apex services, querying data with SOQL.',
      ],
      es: [
        'Desarrollé la mayor parte de la interfaz de una aplicación que genera datos de prueba para los gráficos de reportes de Salesforce, con React, Tailwind CSS y Context API.',
        'Trabajé en sus endpoints de Node.js y Express, conectados a Salesforce con JSforce y con sesiones en Redis. Un solo despliegue en Heroku servía la API y el frontend.',
        'Desarrollé Lightning Web Components y servicios Apex, con consultas SOQL.',
      ],
    },
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'Redis', 'Salesforce', 'Heroku'],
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
  'Pinia',
  'Lit',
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
