// Tous les textes fixes du site, en français et en anglais.
// Pour changer un texte de l'interface, c'est ici.

export const languages = { fr: "Français", en: "English" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "fr";

// Chemins de chaque page dans chaque langue
export const routes = {
  home: { fr: "/", en: "/en/" },
  projects: { fr: "/projets/", en: "/en/projects/" },
  notes: { fr: "/notes/", en: "/en/notes/" },
  background: { fr: "/parcours/", en: "/en/background/" },
  cv: { fr: "/cv/", en: "/en/cv/" },
  contact: { fr: "/contact/", en: "/en/contact/" },
} as const;
export type RouteKey = keyof typeof routes;

export const ui = {
  fr: {
    "site.description":
      "Étudiant ingénieur à l'EFREI Paris, je cherche une alternance Data Engineer en banque ou assurance dès septembre 2027. Pipelines de données, dbt, Docker, Prefect, ML.",
    "nav.skip": "Aller au contenu",
    "nav.projects": "Projets",
    "nav.notes": "Notes",
    "nav.background": "Parcours",
    "nav.cv": "CV",
    "nav.contact": "Contact",
    "nav.menu": "Navigation principale",
    "theme.toggle": "Changer de thème (clair ou sombre)",
    "lang.switch": "English version",
    "lang.label": "EN",

    "home.kicker": "Alternance Data Engineer · septembre 2027",
    "home.tagline": "Futur Data Engineer, alternance dès septembre 2027",
    "home.intro":
      "Étudiant ingénieur à l'EFREI Paris (ING1), après un BUT Informatique et une année d'échange au Canada. Je construis des pipelines de données de bout en bout sur des données financières réelles, testés, documentés et en ligne. Je vise un grand groupe de la banque ou de l'assurance.",
    "home.facts.school": "EFREI Paris, ING1",
    "home.facts.target": "Data Engineer en alternance",
    "home.facts.sector": "Banque, assurance, finance",
    "home.facts.start": "Septembre 2027",
    "home.featured": "Projets phares",
    "home.allProjects": "Tous les projets",
    "home.latestNotes": "Dernières notes",
    "home.allNotes": "Toutes les notes",
    "home.cta.projects": "Voir les projets",
    "home.cta.cv": "CV",
    "home.cta.contact": "Me contacter",
    "home.latestNote": "Note technique",
    "cta.title": "Je cherche une alternance Data Engineer à partir de septembre 2027.",
    "cta.text": "Un poste dans la banque, l'assurance ou la finance vous intéresse pour ce profil ? Écrivez-moi, je réponds rapidement.",
    "cta.mail": "M'écrire",
    "cta.next": "Projet suivant",
    "form.name": "Nom",
    "form.email": "Votre e-mail",
    "form.company": "Entreprise (facultatif)",
    "form.message": "Message",
    "form.send": "Envoyer",
    "form.sending": "Envoi…",
    "form.subject": "Nouveau message depuis le portfolio",
    "form.success": "Merci, votre message est bien parti. Je vous réponds rapidement.",
    "form.error": "L'envoi n'a pas fonctionné. Vous pouvez m'écrire directement à",
    "project.demoNote": "La démo est hébergée gratuitement : elle peut mettre une trentaine de secondes à démarrer.",
    "arch.steps": "étapes",
    "theme.dark": "Thème sombre",
    "home.cta.linkedin": "LinkedIn",

    "status.done": "Terminé",
    "status.wip": "En cours",

    "projects.title": "Projets",
    "projects.intro":
      "Chaque projet est construit de bout en bout sur des données publiques, avec des tests, une CI et une documentation. Le code est en accès libre.",
    "project.readMore": "Voir le projet",
    "project.problem": "Le problème",
    "project.architecture": "Architecture",
    "project.stack": "Stack",
    "project.results": "Résultats chiffrés",
    "project.details": "En détail",
    "project.code": "Code source",
    "project.demo": "Démo en ligne",
    "project.doc": "Documentation (PDF)",
    "project.back": "Tous les projets",

    "notes.title": "Notes techniques",
    "notes.intro":
      "Des articles courts sur ce que j'apprends en construisant mes projets : ce qui a marché, ce qui a cassé, et pourquoi.",
    "notes.back": "Toutes les notes",
    "notes.empty": "Aucune note pour l'instant.",
    "notes.minutes": "min de lecture",

    "bg.title": "Parcours et compétences",
    "bg.education": "Formation",
    "bg.skills": "Compétences",
    "bg.languages": "Langues",

    "cv.title": "CV",
    "cv.download": "Télécharger le CV (PDF)",
    "cv.intro":
      "Mon CV en une page : alternance Data Engineer de 24 mois à partir de septembre 2027, stage chez BNP Paribas CIB, stage de recherche en IA à l'UQAC et trois projets data publics.",
    "cv.open": "Ouvrir dans un nouvel onglet",
    "cv.preview": "Aperçu du CV",
    "cv.fallback": "Votre navigateur n'affiche pas le PDF ici.",
    "cv.soon":
      "La version PDF de mon CV arrive bientôt. En attendant, mon profil LinkedIn et cette page Parcours résument mon profil.",

    "contact.title": "Contact",
    "contact.intro":
      "Je cherche une alternance Data Engineer à partir de septembre 2027, de préférence dans un grand groupe de la banque ou de l'assurance. Le plus simple est de m'écrire par mail ou sur LinkedIn.",
    "contact.email": "E-mail",
    "contact.linkedin": "LinkedIn",
    "contact.github": "GitHub",
    "contact.formTitle": "Envoyer un message",
    "contact.availability":
      "De janvier à mai 2027, je suis en semestre à l'étranger en Malaisie (UTC+8) : disponible pour des entretiens en visio.",

    "footer.built": "Site statique construit avec Astro, hébergé sur GitHub Pages.",
    "404.title": "Page introuvable",
    "404.text": "Cette page n'existe pas ou a été déplacée.",
    "404.back": "Retour à l'accueil",
  },
  en: {
    "site.description":
      "Engineering student at EFREI Paris looking for a data engineering apprenticeship in banking or insurance from September 2027. Data pipelines, dbt, Docker, Prefect, ML.",
    "nav.skip": "Skip to content",
    "nav.projects": "Projects",
    "nav.notes": "Notes",
    "nav.background": "Background",
    "nav.cv": "Resume",
    "nav.contact": "Contact",
    "nav.menu": "Main navigation",
    "theme.toggle": "Switch theme (light or dark)",
    "lang.switch": "Version française",
    "lang.label": "FR",

    "home.kicker": "Data engineering apprenticeship · September 2027",
    "home.tagline": "Future Data Engineer, apprenticeship from September 2027",
    "home.intro":
      "Engineering student at EFREI Paris (first year of the master's-level programme), after a two-year computer science degree and an exchange year in Canada. I build end-to-end data pipelines on real financial data, tested, documented and deployed. I am aiming for a large banking or insurance group.",
    "home.facts.school": "EFREI Paris, 1st year",
    "home.facts.target": "Data Engineer apprentice",
    "home.facts.sector": "Banking, insurance, finance",
    "home.facts.start": "September 2027",
    "home.featured": "Featured projects",
    "home.allProjects": "All projects",
    "home.latestNotes": "Latest notes",
    "home.allNotes": "All notes",
    "home.cta.projects": "See projects",
    "home.cta.cv": "Resume",
    "home.cta.contact": "Contact me",
    "home.latestNote": "Technical note",
    "cta.title": "I am looking for a Data Engineer apprenticeship from September 2027.",
    "cta.text": "Hiring for a role in banking, insurance or finance? Email me, I reply quickly.",
    "cta.mail": "Email me",
    "cta.next": "Next project",
    "form.name": "Name",
    "form.email": "Your email",
    "form.company": "Company (optional)",
    "form.message": "Message",
    "form.send": "Send",
    "form.sending": "Sending…",
    "form.subject": "New message from the portfolio",
    "form.success": "Thank you, your message is on its way. I will get back to you soon.",
    "form.error": "Sending failed. You can email me directly at",
    "project.demoNote": "The demo runs on a free host: it can take about thirty seconds to start.",
    "arch.steps": "steps",
    "theme.dark": "Dark theme",
    "home.cta.linkedin": "LinkedIn",

    "status.done": "Complete",
    "status.wip": "In progress",

    "projects.title": "Projects",
    "projects.intro":
      "Each project is built end to end on public data, with tests, CI and documentation. The code is open source.",
    "project.readMore": "View project",
    "project.problem": "The problem",
    "project.architecture": "Architecture",
    "project.stack": "Stack",
    "project.results": "Key results",
    "project.details": "In detail",
    "project.code": "Source code",
    "project.demo": "Live demo",
    "project.doc": "Documentation (PDF, French)",
    "project.back": "All projects",

    "notes.title": "Technical notes",
    "notes.intro":
      "Short articles about what I learn while building my projects: what worked, what broke, and why.",
    "notes.back": "All notes",
    "notes.empty": "No notes yet.",
    "notes.minutes": "min read",

    "bg.title": "Background and skills",
    "bg.education": "Education",
    "bg.skills": "Skills",
    "bg.languages": "Languages",

    "cv.title": "Resume",
    "cv.download": "Download resume (PDF)",
    "cv.intro":
      "My one-page resume (in French): 24-month Data Engineer apprenticeship from September 2027, internship at BNP Paribas CIB, AI research internship at UQAC and three public data projects.",
    "cv.open": "Open in a new tab",
    "cv.preview": "Resume preview",
    "cv.fallback": "Your browser cannot display the PDF here.",
    "cv.soon":
      "The PDF version of my resume is coming soon. In the meantime, my LinkedIn profile and the Background page sum up my profile.",

    "contact.title": "Contact",
    "contact.intro":
      "I am looking for a data engineering apprenticeship from September 2027, ideally in a large banking or insurance group. The easiest way to reach me is by email or on LinkedIn.",
    "contact.email": "Email",
    "contact.linkedin": "LinkedIn",
    "contact.github": "GitHub",
    "contact.formTitle": "Send a message",
    "contact.availability":
      "From January to May 2027 I am on a study semester in Malaysia (UTC+8) and available for video interviews.",

    "footer.built": "Static site built with Astro, hosted on GitHub Pages.",
    "404.title": "Page not found",
    "404.text": "This page does not exist or has moved.",
    "404.back": "Back to home",
  },
} as const;

export type UiKey = keyof (typeof ui)["fr"];

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

/** Langue de la page, déduite de son URL (/en/... = anglais). */
export function getLangFromUrl(url: URL): Lang {
  return url.pathname.startsWith("/en/") || url.pathname === "/en" ? "en" : "fr";
}

/** Chemin d'une page de projet ou de note dans une langue. */
export function projectPath(lang: Lang, slug: string) {
  return `${routes.projects[lang]}${slug}/`;
}
export function notePath(lang: Lang, slug: string) {
  return `${routes.notes[lang]}${slug}/`;
}

/** Formate une date à la française ou à l'anglaise. */
export function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
