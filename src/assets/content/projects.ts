import type { ImageMetadata } from 'astro';

import flowaterImage from '@images/projects/flowater.jpeg';
import vasiImage from '@images/projects/vasi.jpg';
import pasariImage from '@images/projects/pasari.png';
import lugpdevImage from '@images/projects/lugpdev.png';
import nextflixImage from '@images/projects/nextflix.png';

export interface Project {
  title: string;
  image: ImageMetadata;
  description: {
    en: Description;
    es: Description;
  };
  techStack: string[];
  url?: string;
}

type Description = {
  mainText: string;
  bullets: string[];
};

export const projects: Project[] = [
  {
    title: 'Flowater',
    image: flowaterImage,
    description: {
      en: {
        mainText:
          'IoT system to detect leaks and open faucets at home. Sensors connected to an ESP32 measure water flow and a web app shows live consumption, history and alerts. 2nd place at Expoingeniería 2026, Cyber category. I was responsible for the backend.',
        bullets: [
          'ESP32 telemetry ingestion via MQTT and storage in MySQL',
          'REST API for consumption and flow, documented with Swagger/OpenAPI',
          'Leak and open-faucet detection with a rule-based system, and live alerts via WebSocket',
        ],
      },
      es: {
        mainText:
          'Sistema IoT para detectar fugas y llaves abiertas en casa. Sensores conectados a un ESP32 miden el flujo de agua y una app web muestra el consumo en vivo, el historial y las alertas. 2.º lugar en Expoingeniería 2026, categoría Cyber. Fui responsable del backend.',
        bullets: [
          'Ingesta de telemetría del ESP32 por MQTT y almacenamiento en MySQL',
          'API REST de consumo y flujo, documentada con Swagger/OpenAPI',
          'Detección de fugas y llaves abiertas con un sistema de reglas, y alertas en vivo por WebSocket',
        ],
      },
    },
    techStack: ['Node.js', 'TypeScript', 'Express', 'MySQL'],
    url: 'https://github.com/FlowaterMX/flowater-backend',
  },
  {
    title: 'VASI',
    image: vasiImage,
    description: {
      en: {
        mainText:
          "Educational app that generates AI-powered quizzes and personalized explanations so students can check whether they've mastered a topic. I was the team's only developer; finalist at PrepApps 2024.",
        bullets: [
          'Designed the UI in Figma and built the full app with Next.js (App Router) and TypeScript',
          'Authentication with NextAuth.js and per-user chat history with Prisma and Supabase',
          'Quiz generation with Vercel AI SDK and OCR with Tesseract.js to upload images and PDFs',
          'Unit tests with Jest and end-to-end tests with Cypress',
        ],
      },
      es: {
        mainText:
          'App educativa que genera quizzes y explicaciones personalizadas con IA para que los estudiantes comprueben si dominan un tema. Fui el único programador del equipo; finalista de PrepApps 2024.',
        bullets: [
          'Diseñé la interfaz en Figma y desarrollé la app completa con Next.js (App Router) y TypeScript',
          'Autenticación con NextAuth.js e historial de chats por usuario con Prisma y Supabase',
          'Generación de quizzes con Vercel AI SDK y OCR con Tesseract.js para subir imágenes y PDFs',
          'Tests unitarios con Jest y end-to-end con Cypress',
        ],
      },
    },
    techStack: [
      'Nextjs',
      'TypeScript',
      'Prisma',
      'Tailwindcss',
      'Vercel AI SDK',
    ],
  },
  {
    title: 'Pasari RPI',
    image: pasariImage,
    description: {
      en: {
        mainText:
          'I developed the official website for the Pasari RPI team, with focus on multilingual content, performance and responsive design.',
        bullets: [
          'Complete internationalization (ES/EN) with dynamic routes',
          'Filtering system using query parameters',
          'Performance optimization with Astro Islands and static generation',
          'Reusable components with type safety in TypeScript',
          'Responsive and modular design with Tailwind CSS',
        ],
      },
      es: {
        mainText:
          'Desarrollé el sitio web oficial del equipo Pasari RPI, con enfoque en contenido multilingüe, rendimiento y diseño responsivo.',
        bullets: [
          'Internacionalización completa (ES/EN) con rutas dinámicas',
          'Sistema de filtrado utilizando query parameters',
          'Optimización de rendimiento con Astro Islands y generación estática',
          'Componentes reutilizables con type safety en TypeScript',
          'Diseño responsivo y modular con Tailwind CSS',
        ],
      },
    },
    techStack: ['Astro', 'React', 'Tailwindcss', 'TypeScript'],
    url: 'https://pasarirpi.com',
  },
  {
    title: 'Lugp.dev',
    image: lugpdevImage,
    description: {
      en: {
        mainText:
          'I developed a personal technical blog to share web development learnings, with search and content filtering system.',
        bullets: [
          'Content management in Markdown through Astro Content Collections',
          'Search system and filtering by categories',
          'Architecture based on reusable components',
          'CI/CD integration with GitHub Actions',
          'Unit testing with Vitest and end-to-end tests with Cypress',
        ],
      },
      es: {
        mainText:
          'Desarrollé un blog técnico personal para compartir aprendizajes de desarrollo web, con sistema de búsqueda y filtrado de contenido.',
        bullets: [
          'Gestión de contenido en Markdown mediante Astro Content Collections',
          'Sistema de búsqueda y filtrado por categorías',
          'Arquitectura basada en componentes reutilizables',
          'Integración de CI/CD con GitHub Actions',
          'Testing unitario con Vitest y pruebas end-to-end con Cypress',
        ],
      },
    },
    techStack: ['Astro', 'TypeScript', 'Tailwindcss', 'Cypress'],
    url: 'https://www.lugp.dev',
  },
  {
    title: 'Nextflix',
    image: nextflixImage,
    description: {
      en: {
        mainText:
          'I developed a functional Netflix clone focused on authentication, API consumption and streaming platform structure.',
        bullets: [
          'Authentication and protected routes with NextAuth.js and middleware',
          'Internationalization (ES/EN) with dynamic routes',
          'Integration with TMDB API for dynamic content',
          'Subscription system with multiple plans',
          'Form validation with Formik and Yup',
          'Interface built with Shadcn UI and Tailwind CSS',
        ],
      },
      es: {
        mainText:
          'Desarrollé un clon funcional de Netflix enfocado en autenticación, consumo de APIs y estructura de una plataforma de streaming',
        bullets: [
          'Autenticación y rutas protegidas con NextAuth.js y middleware',
          'Internacionalización (ES/EN) con rutas dinámicas',
          'Integración con TMDB API para contenido dinámico',
          'Sistema de suscripción con múltiples planes',
          'Validación de formularios con Formik y Yup',
          'Interfaz construida con Shadcn UI y Tailwind CSS',
        ],
      },
    },
    techStack: ['Nextjs', 'Prisma', 'Tailwind', 'Typescript'],
    url: 'https://nextflix-lugpdev.vercel.app/en/landing',
  },
];
