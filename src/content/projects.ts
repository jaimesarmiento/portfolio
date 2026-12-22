import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n';
import chapaGame from '../assets/chapa11-guess-game.jpg';
import intiPanel from '../assets/inti-reserve-panel.jpg';
import rantiHome from '../assets/ranti-store-home.jpg';

export interface Project {
  id: string;
  title: string;
  year: string;
  category: Localized;
  /** The strongest point of the project, readable on the card without opening it. */
  highlight: Localized;
  description: Localized;
  tools: string[];
  sample: boolean;
  tone: 'violet' | 'blue' | 'yellow' | 'green' | 'coral';
  image?: ImageMetadata;
  alt?: Localized;
  repository?: string;
  /** Public address of a running deployment, shown as "View live demo". */
  demo?: string;
  /** Keeps a project out of the site, for example while its repository is private. */
  hidden?: boolean;
}

// In carousel order.
const allProjects: Project[] = [
  {
    id: 'inti-reserve',
    title: 'Inti Reserve',
    year: '2026',
    category: { en: 'Booking platform', es: 'Plataforma de reservas' },
    highlight: {
      en: 'PostgreSQL rules out double bookings, even when two customers confirm at the same instant.',
      es: 'PostgreSQL impide las reservas duplicadas, incluso si dos clientes confirman a la vez.',
    },
    description: {
      en: 'A product in development: online booking and returning customers for barbershops and beauty salons in Peru. Businesses share a booking page and manage their agenda, team, services and customers, with rebooking suggestions and WhatsApp reminders. The database itself rules out double bookings, and the live demo runs entirely in the browser, without an account.',
      es: 'Un producto en desarrollo: reservas online y clientes recurrentes para barberías y salones de belleza en Perú. Los negocios comparten una página de reservas y gestionan su agenda, equipo, servicios y clientes, con sugerencias para volver a reservar y recordatorios por WhatsApp. La propia base de datos impide las reservas duplicadas, y la demo en vivo funciona por completo en el navegador, sin crear una cuenta.',
    },
    tools: ['React', 'TypeScript', 'Hono', 'PostgreSQL', 'Drizzle'],
    sample: false,
    tone: 'yellow',
    image: intiPanel,
    alt: {
      en: 'Inti Reserve demo panel for a sample barbershop, showing today’s bookings, estimated income, no-show rate and customers due to return.',
      es: 'Panel de demo de Inti Reserve para una barbería de ejemplo, con las reservas del día, los ingresos estimados, la tasa de inasistencia y los clientes que deberían volver.',
    },
    repository: 'https://github.com/jaimesarmiento/inti-reserve',
    demo: 'https://inti.jaimesarmiento.dev',
  },
  {
    id: 'ranti-store',
    title: 'Ranti Store',
    year: '2026',
    category: { en: 'E-commerce', es: 'E-commerce' },
    highlight: {
      en: 'An AI shopping assistant recommends products from the store’s own catalog.',
      es: 'Un asistente de compras con IA recomienda productos del catálogo de la tienda.',
    },
    description: {
      en: 'A project in development: an online technology store for Peru and Latin America, with a product catalog, an AI shopping assistant that answers from the catalog and the FAQ, an admin panel with analytics and a read-only demo role. Server-rendered and cached on Cloudflare Workers, secured with Supabase row-level security, and tested for SEO and WCAG 2.2 AA accessibility.',
      es: 'Un proyecto en desarrollo: una tienda online de tecnología para Perú y Latinoamérica, con catálogo de productos, un asistente de compras con IA que responde con el catálogo y las preguntas frecuentes, un panel de administración con analíticas y un rol de demo de solo lectura. Renderizada en el servidor y en caché en Cloudflare Workers, protegida con la seguridad a nivel de fila de Supabase, y probada en SEO y accesibilidad WCAG 2.2 AA.',
    },
    tools: ['Nuxt', 'Vue', 'TypeScript', 'Supabase', 'Cloudflare Workers'],
    sample: false,
    tone: 'blue',
    image: rantiHome,
    alt: {
      en: 'Ranti Store home page with a search bar, product categories, a laptop sale banner and promotions for Yape payments and free shipping.',
      es: 'Página de inicio de Ranti Store con un buscador, categorías de productos, un banner de ofertas en laptops y promociones de pago con Yape y envío gratis.',
    },
    repository: 'https://github.com/jaimesarmiento/ranti-store',
    demo: 'https://ranti.jaimesarmiento.dev',
  },
  {
    id: 'chapa11',
    title: 'Chapa11',
    year: '2026',
    category: { en: 'Football mini-games', es: 'Minijuegos de fútbol' },
    highlight: {
      en: 'A daily football challenge backed by its own API.',
      es: 'Un reto diario de fútbol con su propia API.',
    },
    description: {
      en: 'A personal project in development: football mini-games covering international and Peruvian football. Adivina is the first game: identify a player from clues, with a custom API and progress saved in PostgreSQL.',
      es: 'Un proyecto personal en desarrollo: minijuegos de fútbol sobre el fútbol internacional y peruano. Adivina es el primer juego: identifica a un jugador a partir de pistas, con una API propia y el progreso guardado en PostgreSQL.',
    },
    tools: ['Next.js', 'TypeScript', 'Express', 'PostgreSQL'],
    sample: false,
    tone: 'violet',
    image: chapaGame,
    alt: {
      en: 'Chapa11 Adivina el jugador daily challenge, with the first clue, a player search field and four optional clues to unlock.',
      es: 'Reto diario de Adivina el jugador en Chapa11, con la primera pista, un buscador de jugadores y cuatro pistas opcionales por desbloquear.',
    },
    repository: 'https://github.com/jaimesarmiento/chapa-11',
    // The repository is private and there is no demo yet, so its link would be broken.
    hidden: true,
  },
];

export const projects = allProjects.filter((project) => !project.hidden);
