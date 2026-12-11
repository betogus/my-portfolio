// Todo el contenido del sitio. Cambiá textos, proyectos y links acá, sin tocar los componentes.

import retrato from "../assets/retrato.webp";
import apoloStudio from "../assets/projects/apolo-studio.webp";
import caroAltomonte from "../assets/projects/caro-altomonte.webp";
import cota from "../assets/projects/cota.webp";
import stefEstudioCreativo from "../assets/projects/stef-estudio-creativo.webp";
import convexaDigital from "../assets/projects/convexa-digital.webp";
import academiaQaClaude from "../assets/certificates/academia-qa-claude.webp";
import academiaQaN8n from "../assets/certificates/academia-qa-n8n.webp";
import aluraJavaBaseDeDatos from "../assets/certificates/alura-java-base-de-datos.webp";
import aluraJavaJreJdk from "../assets/certificates/alura-java-jre-jdk.webp";
import coderhouseBackend from "../assets/certificates/coderhouse-backend.webp";
import coderhouseCarreraFullStack from "../assets/certificates/coderhouse-carrera-full-stack.webp";
import coderhouseDesarrolloDeAplicaciones from "../assets/certificates/coderhouse-desarrollo-de-aplicaciones.webp";
import coderhouseDesarrolloWeb from "../assets/certificates/coderhouse-desarrollo-web.webp";
import coderhouseJavascript from "../assets/certificates/coderhouse-javascript.webp";
import coderhouseReact from "../assets/certificates/coderhouse-react.webp";
import efSetInglesC1 from "../assets/certificates/ef-set-ingles-c1.webp";
import macwebWordpress from "../assets/certificates/macweb-wordpress.webp";
import noCountry from "../assets/certificates/no-country.webp";
import oracleOneDevEnFormacion from "../assets/certificates/oracle-one-dev-en-formacion.webp";
import oracleOneJavaOrientadoAObjetos from "../assets/certificates/oracle-one-java-orientado-a-objetos.webp";

// ---------- Contacto (definido una sola vez) ----------

// TODO: confirmar el número. El CV dice +54 351 281 1582 y en Argentina
// el enlace de WhatsApp a un celular suele llevar un 9 después del 54.
const whatsappNumber = "543515505435";
const whatsappMessage = "Hola Gustavo, vi tu portfolio y quiero hacerte una consulta.";

export const contact = {
  name: "Gustavo Torres",
  email: "betogus2009@gmail.com",
  linkedin: "https://www.linkedin.com/in/betogus2009/",
  github: "https://github.com/betogus",
  whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
};

// ---------- Documentos que se abren en la ventana ----------

export type ViewerDoc = {
  title: string;
  image: string;
  // Si está, la ventana muestra "Abrir PDF".
  pdf?: string;
};

export const cv: ViewerDoc = {
  title: "CV de Gustavo Torres, en inglés",
  image: "/cv-vista-previa.webp",
  pdf: "/cv-gustavo-torres.pdf",
};

// ---------- Menú ----------

export const navItems = [
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "experiencia", label: "Experiencia" },
  { id: "que-hago", label: "Qué hago" },
  { id: "proyectos", label: "Proyectos" },
  { id: "habilidades", label: "Habilidades" },
  { id: "testimonios", label: "Testimonios" },
  { id: "certificados", label: "Certificados" },
];

// ---------- Inicio ----------

export const hero = {
  title: "Desarrollo aplicaciones con código y webs con WordPress, Wix y Framer.",
  text: "Soy Gustavo Torres, desarrollador full stack en Córdoba, Argentina. Trabajo en remoto, en español y en inglés (C1).",
  photo: retrato,
  photoAlt: "Gustavo Torres, de brazos cruzados, con anteojos y camisa blanca",
};

// ---------- Dos bloques ----------

export const paths = {
  team: {
    title: "¿Buscás un desarrollador para tu equipo?",
    text: "Trabajo con React, Node.js, Java y Spring Boot. Acá está mi recorrido, mi CV y lo que fui estudiando.",
  },
  business: {
    title: "¿Necesitás una web para tu negocio o tu agencia?",
    text: "Hice sitios para agencias y consultoras con WordPress y Wix Studio. También uso WooCommerce y Framer.",
  },
};

// ---------- Sobre mí ----------

export const about = {
  lead: "Soy desarrollador web full stack y vivo en Córdoba, Argentina. Empecé a programar en 2021, por mi cuenta y con cursos, y desde entonces sigo estudiando.",
  body: "Arranqué por HTML, CSS y JavaScript, hice la carrera Full Stack en Coderhouse y después me formé en Java con Oracle Next Education. En los últimos años sumé WordPress, Wix Studio y Framer, y hoy estoy aprendiendo sobre automatización e inteligencia artificial. También estudié inglés en la Facultad de Lenguas de la UNC y tengo nivel C1.",
};

// ---------- Experiencia ----------

export type Job = {
  name: string;
  url?: string;
  role: string;
  // Solo herramientas, nunca tareas.
  tools: string;
};

export const experience: { year: string; jobs: Job[] }[] = [
  {
    year: "2026",
    jobs: [
      { name: "Convexa Digital", url: "https://convexadigital.com", role: "Desarrollador WordPress", tools: "WordPress" },
      { name: "Apolo Studio", url: "https://www.apolostudioar.com", role: "Sitio web de la agencia", tools: "Wix Studio" },
      { name: "Caro Altomonte", url: "https://caroaltomonte.com", role: "Sitio web de la consultora", tools: "WordPress" },
    ],
  },
  {
    year: "2023",
    jobs: [
      { name: "Ensolvers", url: "https://www.ensolvers.com", role: "Software engineer, hasta hoy", tools: "React, Java y Spring Boot" },
      { name: "No Country", role: "Proyecto simulado", tools: "React, Java y PHP" },
      { name: "Santex, XAcademy", role: "Proyecto simulado", tools: "Angular y Node.js" },
    ],
  },
];

// ---------- Qué hago ----------

export const services = [
  { title: "Aplicaciones full stack", text: "Interfaces y APIs con React, Node.js y Java con Spring Boot." },
  { title: "Sitios en WordPress", text: "Sitios a medida y tiendas online con WooCommerce." },
  { title: "Sitios en Wix Studio", text: "Webs para agencias y empresas, con diseño propio y animaciones." },
  { title: "Sitios en Framer", text: "Webs visuales y animadas, como la de Cota." },
  { title: "De diseño a web", text: "Paso diseños de Figma a páginas que funcionan." },
  { title: "Automatizaciones", text: "Flujos con n8n y herramientas de IA como Claude." },
];

// ---------- Proyectos ----------

export type Project = {
  name: string;
  description: string;
  tool: string;
  image: string;
  url: string;
  // "web" muestra "Ver web"; "code" muestra "Código" (para webs que ya no están en línea).
  link: "web" | "code";
  tag?: string;
  // Por defecto la captura se recorta desde arriba.
  imagePosition?: "top" | "left top";
};

export const projects: Project[] = [
  {
    name: "Apolo Studio",
    description: "Agencia de marketing.",
    tool: "Wix Studio",
    image: apoloStudio,
    url: "https://www.apolostudioar.com",
    link: "web",
  },
  {
    name: "Caro Altomonte",
    description: "Consultora de selección en IA y Deep Tech.",
    tool: "WordPress",
    image: caroAltomonte,
    url: "https://caroaltomonte.com",
    link: "web",
  },
  {
    name: "Cota",
    description: "Estudio de arquitectura.",
    tool: "Framer",
    image: cota,
    url: "https://cotaarquitectura.framer.website",
    link: "web",
    tag: "Proyecto conceptual",
  },
  {
    name: "Stef Estudio Creativo",
    description: "Agencia de branding, diseño y desarrollo web.",
    tool: "React",
    image: stefEstudioCreativo,
    url: "https://github.com/betogus/stefestudiocreativo",
    link: "code",
    imagePosition: "left top",
  },
];

export const moreProjects: Project[] = [
  {
    name: "Convexa Digital",
    description: "Consultora de marketing.",
    tool: "WordPress",
    image: convexaDigital,
    url: "https://convexadigital.com",
    link: "web",
  },
];

// ---------- Habilidades ----------

export const skills = [
  { category: "Frontend", items: "React, React Native, TypeScript, JavaScript, Redux, HTML, CSS, SASS, Tailwind CSS, Bootstrap, Material UI y Vite" },
  { category: "Backend", items: "Java, Spring Boot, Node.js y Express" },
  { category: "Bases de datos", items: "MongoDB, MySQL, SQLite, Firebase y Elasticsearch" },
  { category: "Cloud y DevOps", items: "AWS, CloudWatch y Docker" },
  { category: "CMS y constructores web", items: "WordPress, WooCommerce, Wix Studio y Framer" },
  { category: "Automatización e IA", items: "n8n y Claude" },
  { category: "Diseño y equipo", items: "Figma, Git, GitHub, Bitbucket, Postman, Swagger, Jira, Trello y Slack" },
];

// ---------- Testimonios ----------

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const teamTestimonials: Testimonial[] = [
  {
    quote: "Desde el principio se mostró comprometido con su trabajo y siempre dispuesto a ayudar. Tiene conocimientos y experiencia sólidos.",
    name: "Pablo Aquino",
    role: "Desarrollador frontend, compañero en No Country",
  },
  {
    quote: "Es un profesional muy responsable y comprometido, con amplios conocimientos de desarrollo front-end.",
    name: "Natalia Potaves",
    role: "Desarrolladora full stack, compañera en No Country",
  },
  {
    quote: "Siempre dispuesto a escuchar las necesidades del equipo y a resolver los problemas a medida que surgían.",
    name: "Sofía Allegretti",
    role: "Diseñadora UX/UI, compañera en No Country",
  },
];

// Pendientes: Convexa Digital, Apolo Studio y Caro Altomonte.
// El bloque "Clientes" aparece solo cuando esta lista tiene al menos un testimonio.
export const clientTestimonials: Testimonial[] = [];

// ---------- Certificados ----------

export type Certificate = {
  title: string;
  year?: string;
  image: string;
};

export const certificateGroups: { issuer: string; items: Certificate[] }[] = [
  {
    issuer: "Coderhouse",
    items: [
      { title: "Carrera Full Stack", year: "2023", image: coderhouseCarreraFullStack },
      { title: "Programación Backend", year: "2023", image: coderhouseBackend },
      { title: "Desarrollo de Aplicaciones", year: "2023", image: coderhouseDesarrolloDeAplicaciones },
      { title: "React", year: "2022", image: coderhouseReact },
      { title: "JavaScript", year: "2022", image: coderhouseJavascript },
      { title: "Desarrollo Web", year: "2022", image: coderhouseDesarrolloWeb },
    ],
  },
  {
    issuer: "Oracle Next Education y Alura",
    items: [
      { title: "Dev en formación, backend", image: oracleOneDevEnFormacion },
      { title: "Java orientado a objetos", year: "2023", image: oracleOneJavaOrientadoAObjetos },
      { title: "Java con bases de datos", year: "2023", image: aluraJavaBaseDeDatos },
      { title: "Java JRE y JDK", year: "2023", image: aluraJavaJreJdk },
    ],
  },
  {
    issuer: "Academia QA",
    items: [
      { title: "Claude y su ecosistema de IA", year: "2026", image: academiaQaClaude },
      { title: "Automatización con IA y n8n", image: academiaQaN8n },
    ],
  },
  {
    issuer: "MacWeb",
    items: [{ title: "Sitios web con WordPress", year: "2025", image: macwebWordpress }],
  },
  {
    issuer: "No Country",
    items: [{ title: "Experiencia como developer", image: noCountry }],
  },
  {
    issuer: "Inglés",
    items: [{ title: "EF SET, 70/100, nivel C1", year: "2023", image: efSetInglesC1 }],
  },
];
