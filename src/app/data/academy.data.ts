/**
 * SoftSpark Academy. Los cursos son las rutas reales y gratuitas publicadas en el sitio de
 * Jhan Gutierrez (blog-personal); los números salen de sus datos. Nada de precios,
 * instructores inventados ni certificaciones oficiales: el certificado de los cursos es
 * un reconocimiento de finalización, no una certificación.
 */
export const ACADEMY_BASE = 'https://gjhan10.github.io/blog-personal/';

export interface AcademyCourse {
  id: string;
  title: string;
  desc: string;
  level: string;
  requires: string;
  modules: string[];
  lessons: number;
  evaluations: number;
  tags: string[];
  url: string;
}

export const COURSE_FORMAT = {
  modality: 'En línea, a tu ritmo',
  price: 'Gratis, sin registro',
  practice: 'Ejemplos ejecutables y evaluaciones con la respuesta explicada',
};

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'curso-java',
    title: 'Java: de cero a experto',
    desc: 'Fundamentos, OOP, colecciones, lambdas, concurrencia, novedades hasta Java 27, pruebas y herramientas de build.',
    level: 'Fundamentos → Avanzado',
    requires: 'Ninguno: empieza desde cero.',
    modules: ['Fundamentos', 'OOP', 'Arrays y colecciones', 'Recursividad', 'Excepciones', 'Genéricos y lambdas', 'E/S y archivos', 'Concurrencia', 'Java moderno', 'Herramientas y buenas prácticas'],
    lessons: 58,
    evaluations: 10,
    tags: ['JDK', 'OOP', 'Stream API', 'JUnit 5', 'Java 25 LTS'],
    url: ACADEMY_BASE + 'curso-java/',
  },
  {
    id: 'springboot',
    title: 'Spring Boot: principiante a avanzado',
    desc: 'IoC, Spring MVC REST, Spring Data JPA, Spring Security, testing, despliegue con Docker y lo nuevo de Spring Boot 4.',
    level: 'Principiante → Avanzado',
    requires: 'Java con OOP, colecciones y lambdas.',
    modules: ['Introducción y setup', 'IoC e inyección de dependencias', 'Spring MVC REST', 'Spring Data JPA', 'Spring Security', 'Testing', 'Actuator y métricas', 'Despliegue', 'Spring Boot moderno'],
    lessons: 51,
    evaluations: 9,
    tags: ['Spring Boot 4', 'REST', 'JPA', 'JWT', 'Docker'],
    url: ACADEMY_BASE + 'springboot/',
  },
  {
    id: 'webflux',
    title: 'Spring WebFlux: programación reactiva',
    desc: 'Reactive Streams, Project Reactor, WebFlux, R2DBC, WebClient y seguridad reactiva.',
    level: 'Principiante → Avanzado',
    requires: 'Spring Boot y la Stream API de Java.',
    modules: ['Programación reactiva', 'Flux y Mono', 'Controladores WebFlux', 'R2DBC y datos reactivos', 'Seguridad reactiva', 'WebClient', 'Testing reactivo', 'Despliegue y rendimiento'],
    lessons: 38,
    evaluations: 8,
    tags: ['Mono/Flux', 'R2DBC', 'WebClient', 'Reactor'],
    url: ACADEMY_BASE + 'webflux/',
  },
  {
    id: 'design-patterns',
    title: 'Patrones de diseño: los 23 de GoF',
    desc: 'Creacionales, estructurales y de comportamiento, cada uno con su ejemplo en Java.',
    level: 'Intermedio → Avanzado',
    requires: 'Java orientado a objetos.',
    modules: ['Creacionales', 'Estructurales', 'Comportamiento'],
    lessons: 23,
    evaluations: 3,
    tags: ['GoF', 'UML', 'Java'],
    url: ACADEMY_BASE + 'design-patterns/',
  },
  {
    id: 'microservices',
    title: 'Patrones de microservicios',
    desc: 'Comunicación, resiliencia, gateway, CQRS, observabilidad y fundamentos de arquitectura distribuida.',
    level: 'Avanzado',
    requires: 'Spring Boot y APIs REST.',
    modules: ['Fundamentos y descomposición', 'Comunicación entre servicios', 'Resiliencia', 'CQRS y Event Sourcing', 'API Gateway y seguridad', 'Observabilidad y despliegue'],
    lessons: 36,
    evaluations: 6,
    tags: ['Circuit Breaker', 'CQRS', 'API Gateway'],
    url: ACADEMY_BASE + 'microservices/',
  },
];

export const ACADEMY_TOTAL_LESSONS = ACADEMY_COURSES.reduce((n, c) => n + c.lessons, 0);

/** Formatos a consultar: sin fechas, precios ni cupos inventados. */
export const ACADEMY_OFFERS: { id: string; title: string; text: string; points: string[] }[] = [
  {
    id: 'mentorias',
    title: 'Mentorías personalizadas',
    text: 'Sesiones uno a uno para destrabar un tema, revisar tu código o preparar el salto a backend.',
    points: ['Revisión de código y de proyectos personales', 'Plan de estudio según tu objetivo', 'Preparación para entrevistas técnicas'],
  },
  {
    id: 'empresas',
    title: 'Capacitaciones corporativas',
    text: 'Formación para equipos que adoptan Java, Spring Boot o una arquitectura de servicios.',
    points: ['Temario adaptado al stack del equipo', 'Ejercicios sobre casos de la empresa', 'Modalidad remota'],
  },
  {
    id: 'workshops',
    title: 'Workshops tecnológicos',
    text: 'Talleres prácticos de una sesión sobre un tema concreto: APIs, pruebas, Git o buenas prácticas.',
    points: ['Un tema, de principio a fin', 'Práctica guiada', 'Material para repasar después'],
  },
];
