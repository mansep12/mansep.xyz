/**
 * UI strings (chrome, labels, accessibility text). Page prose lives in
 * content collections, not here. Spanish is the reference; the types require
 * every key in every locale.
 */

import type { Lang } from "./locales";

const es = {
  "skip.toContent": "Saltar al contenido",
  "nav.label": "Principal",
  "nav.projects": "Proyectos",
  "nav.research": "Investigación",
  "nav.cv": "CV",
  "lang.switch": "English",
  "lang.switchTitle": "Leer esta página en inglés",
  "theme.system": "Sistema",
  "theme.light": "Claro",
  "theme.dark": "Oscuro",
  "theme.aria.system": "Tema: sistema. Cambiar a claro",
  "theme.aria.light": "Tema: claro. Cambiar a oscuro",
  "theme.aria.dark": "Tema: oscuro. Cambiar a sistema",
  "footer.contact": "Contacto",
  "footer.email": "Correo",
  "footer.siteLinks": "Sobre este sitio",
  "footer.colophon": "Colofón",
  "footer.privacy": "Privacidad",
  "footer.license": "Código bajo licencia MIT. Contenido con todos los derechos reservados.",
  "footer.builtFrom": "Compilado desde",
  "home.projects": "Proyectos",
  "home.allProjects": "Todos los proyectos",
  "home.research": "Investigación",
  "home.researchText":
    "Si tres personas de una facultad votaron lo mismo, publicar la estadística de esa facultad revela sus votos. Mi tesis busca cómo publicar estadísticas útiles y verificables sin romper ese secreto. La figura usa datos de ejemplo.",
  "home.researchLink": "Más sobre la investigación",
  "home.ciberlac": "CiberLAC, en Brasil",
  "home.ciberlacText":
    "En agosto de 2026 fui uno de los tres estudiantes seleccionados para representar a la Universidad de Chile en la Escuela de Ciberseguridad CiberLAC, en Florianópolis. La organizan el Banco Interamericano de Desarrollo y la Red CiberLAC.",
  "home.ciberlacText2":
    "Fueron diez días y 65 horas de cursos con estudiantes e investigadores de toda Latinoamérica. Los temas que más me llevé fueron criptografía poscuántica y blockchain, los más cercanos a mi tesis.",
  "home.contact": "Contacto",
  "home.updated": "Actualizado:",
  "contact.email": "Correo",
  "contact.availability":
    "Busco trabajo como backend, full-stack o security engineer en Santiago, remoto o híbrido, de preferencia en equipos que trabajen en inglés.",
  "projects.title": "Proyectos",
  "projects.description":
    "Proyectos de Manuel Sepúlveda: hackatones, productos propios y aplicaciones, con su resultado y sus enlaces.",
  "projects.intro":
    "Hackatones y productos propios. Cada ficha cuenta el problema, cómo funciona, qué hice yo y qué le falta.",
  "projects.empty":
    "Las fichas de los proyectos todavía no están publicadas aquí. Mientras tanto, el código está en",
  "projects.year": "Año",
  "projects.status": "Estado",
  "projects.repo": "Código",
  "projects.demo": "Demo",
  "projects.video": "Video",
  "status.done": "terminado",
  "status.mvp": "MVP",
  "status.in-progress": "en curso",
  "status.paused": "en pausa",
  "research.title": "Investigación",
  "research.description":
    "Tesis de magíster de Manuel Sepúlveda en el CLCERT de la Universidad de Chile, sobre cómo publicar estadísticas de una votación electrónica sin romper el secreto del voto.",
  "research.intro":
    "Mi tesis de magíster en el CLCERT, el laboratorio de criptografía aplicada y ciberseguridad de la Universidad de Chile.",
  "research.institution": "Institución",
  "research.advisors": "Profesores guía",
  "research.status": "Estado",
  "research.year": "Año",
  "research.repo": "Código",
  "research.pdf": "PDF",
  "research.doi": "DOI",
  "cv.title": "CV",
  "cv.description":
    "CV de Manuel Sepúlveda: experiencia, proyectos, formación, premios y habilidades.",
  "cv.summary": "Perfil",
  "cv.work": "Experiencia",
  "cv.projects": "Proyectos",
  "cv.education": "Educación",
  "cv.awards": "Premios",
  "cv.certificates": "Formación complementaria",
  "cv.skills": "Habilidades",
  "cv.languages": "Idiomas",
  "cv.timeline": "Línea de tiempo",
  "figure.play": "Reproducir la animación",
  "figure.pause": "Pausar la animación",
  "privacy.contact": "Para cualquier consulta o solicitud sobre tus datos, escríbeme a",
  "colophon.thisBuild": "Esta versión se compiló desde el commit",
  "research.kind.thesis": "Tesis de magíster",
  "research.kind.capsule": "Cápsula de investigación",
  "research.kind.course": "Formación",
} as const;

export type UiKey = keyof typeof es;

const en = {
  "skip.toContent": "Skip to content",
  "nav.label": "Main",
  "nav.projects": "Projects",
  "nav.research": "Research",
  "nav.cv": "CV",
  "lang.switch": "Español",
  "lang.switchTitle": "Read this page in Spanish",
  "theme.system": "System",
  "theme.light": "Light",
  "theme.dark": "Dark",
  "theme.aria.system": "Theme: system. Switch to light",
  "theme.aria.light": "Theme: light. Switch to dark",
  "theme.aria.dark": "Theme: dark. Switch to system",
  "footer.contact": "Contact",
  "footer.email": "Email",
  "footer.siteLinks": "About this site",
  "footer.colophon": "Colophon",
  "footer.privacy": "Privacy",
  "footer.license": "Code under the MIT License. Content all rights reserved.",
  "footer.builtFrom": "Built from",
  "home.projects": "Projects",
  "home.allProjects": "All projects",
  "home.research": "Research",
  "home.researchText":
    "If three people in a faculty voted the same way, publishing that faculty’s statistics reveals their votes. My thesis looks for a way to publish useful, verifiable statistics without breaking that secrecy. The figure uses sample data.",
  "home.researchLink": "More about the research",
  "home.ciberlac": "CiberLAC, in Brazil",
  "home.ciberlacText":
    "In August 2026 I was one of three students selected to represent Universidad de Chile at the CiberLAC Cybersecurity School in Florianópolis, organized by the Inter-American Development Bank and Red CiberLAC.",
  "home.ciberlacText2":
    "It was ten days and 65 hours of courses with students and researchers from across Latin America. What stayed with me most was post-quantum cryptography and blockchain, the topics closest to my thesis.",
  "home.contact": "Contact",
  "home.updated": "Updated:",
  "contact.email": "Email",
  "contact.availability":
    "I’m looking for work as a backend, full-stack or security engineer in Santiago, remote or hybrid, preferably on teams that work in English.",
  "projects.title": "Projects",
  "projects.description":
    "Projects by Manuel Sepúlveda: hackathons, his own products and apps, with their results and links.",
  "projects.intro":
    "Hackathons and products of my own. Each page covers the problem, how it works, what I did and what is missing.",
  "projects.empty":
    "The project write-ups are not published here yet. In the meantime, the code is at",
  "projects.year": "Year",
  "projects.status": "Status",
  "projects.repo": "Code",
  "projects.demo": "Demo",
  "projects.video": "Video",
  "status.done": "done",
  "status.mvp": "MVP",
  "status.in-progress": "in progress",
  "status.paused": "paused",
  "research.title": "Research",
  "research.description":
    "Manuel Sepúlveda’s master’s thesis at CLCERT, Universidad de Chile, on publishing statistics of an electronic vote without breaking ballot secrecy.",
  "research.intro":
    "My master’s thesis at CLCERT, the applied cryptography and cybersecurity lab of Universidad de Chile.",
  "research.institution": "Institution",
  "research.advisors": "Advisors",
  "research.status": "Status",
  "research.year": "Year",
  "research.repo": "Code",
  "research.pdf": "PDF",
  "research.doi": "DOI",
  "cv.title": "CV",
  "cv.description": "Manuel Sepúlveda’s CV: experience, projects, education, awards and skills.",
  "cv.summary": "Summary",
  "cv.work": "Experience",
  "cv.projects": "Projects",
  "cv.education": "Education",
  "cv.awards": "Awards",
  "cv.certificates": "Additional training",
  "cv.skills": "Skills",
  "cv.languages": "Languages",
  "cv.timeline": "Timeline",
  "figure.play": "Play the animation",
  "figure.pause": "Pause the animation",
  "privacy.contact": "For any question or request about your data, write to me at",
  "colophon.thisBuild": "This version was built from commit",
  "research.kind.thesis": "Master’s thesis",
  "research.kind.capsule": "Research capsule",
  "research.kind.course": "Training",
} as const satisfies Record<UiKey, string>;

export const ui: Record<Lang, Record<UiKey, string>> = { es, en };

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key];
}

/** `t` bound to one locale, for components that render many strings. */
export function useTranslations(lang: Lang): (key: UiKey) => string {
  return (key) => t(lang, key);
}
