# Yoannlcf.github.io

Mon site portfolio : **https://yoannlcf.github.io** (version anglaise : `/en/`).

Site statique construit avec [Astro](https://astro.build), hébergé gratuitement sur GitHub Pages et déployé automatiquement par GitHub Actions à chaque `git push`.

- Aucun framework JavaScript : le site envoie du HTML et du CSS, plus deux petits scripts (bouton clair/sombre).
- Lighthouse : 100 en performance, accessibilité, bonnes pratiques et SEO.
- Français par défaut, anglais sous `/en/`.
- Projets et notes écrits en Markdown.

---

## Design

Style « puce de silicium » : le site ressemble au plan d'une puce vu au microscope.

- **Couleurs** : fond violet profond (silicium) et accent cuivre (les pistes du circuit), plus un liseré irisé comme seule touche vive. En mode clair, fond lilas très pâle et cuivre plus sombre pour rester lisible. Tout est réglé en haut de `src/styles/global.css`.
- **Typo** : Archivo, auto-hébergée via `@fontsource-variable/archivo` (aucune requête vers Google Fonts). Son axe de largeur sert à élargir le nom et les titres.
- **Élément signature** : le schéma d'architecture dessiné comme un circuit (`src/components/Architecture.astro`), généré à partir du champ `architecture` de chaque projet. Sur l'accueil, il montre le projet phare. Seule animation du site : le courant qui passe d'un bloc à l'autre au chargement (désactivée si le système demande moins d'animations).
- **Page du projet BCE** : la console du vrai run Prefect et le graphique du taux de dépôt de la BCE (`src/components/RateChart.astro`), calculé au build. Ses valeurs sont écrites dans ce fichier : ajouter une ligne à chaque décision de la BCE, avec la date d'entrée en vigueur, puis mettre à jour la légende.

## 1. Lancer le site sur mon ordinateur

Il faut [Node.js](https://nodejs.org) en version 22.23 ou plus (`node -v` pour vérifier).

Installer Astro (une seule fois, crée `node_modules/`) :

```bash
npm install
```

Lancer le site sur http://localhost:4321 (il se recharge à chaque modification, `Ctrl+C` pour arrêter) :

```bash
npm run dev
```

> Sur Mac (zsh), ne copie pas les commentaires `# ...` après une commande : zsh les passe comme arguments. Une commande par ligne.

Avant de pousser, je vérifie que le site se construit sans erreur :

```bash
npm run build
npm run preview
```

`build` construit le site final dans `dist/`, `preview` l'affiche sur http://localhost:4321.

## 2. Comment le projet est rangé

```
src/
├── content/
│   ├── projects/fr/*.md    # un fichier = un projet (français)
│   ├── projects/en/*.md    # le même projet en anglais (même nom de fichier)
│   ├── notes/fr/*.md       # un fichier = une note technique
│   └── notes/en/*.md
├── content.config.ts       # liste des champs obligatoires des projets et des notes
├── consts.ts               # mes liens (mail, LinkedIn, GitHub) et le réglage du CV
├── i18n/ui.ts              # tous les textes de l'interface, en français et en anglais
├── views/                  # le contenu de chaque page, partagé entre les deux langues
├── pages/                  # les adresses du site : un fichier = une URL
├── components/             # morceaux réutilisés (en-tête, carte de projet, schéma…)
├── layouts/Base.astro      # le gabarit commun : <head>, SEO, en-tête, pied de page
├── styles/global.css       # tout le style, avec les couleurs clair/sombre en haut
└── assets/                 # images optimisées automatiquement (WebP, plusieurs tailles)
public/                     # fichiers copiés tels quels : favicon, image de partage, PDF
.github/workflows/deploy.yml  # construit et publie le site à chaque push sur main
```

## 3. Ajouter un projet

1. Copier `src/content/projects/fr/ecb-rates-pipeline.md` sous un nouveau nom, par exemple `rag-cac40.md`. **Le nom du fichier devient l'adresse** : `/projets/rag-cac40/`.
2. Remplir l'en-tête (entre les deux lignes `---`) :

   ```yaml
   title: "Nom du projet"
   summary: "Une phrase qui dit ce que fait le projet."
   status: wip            # done = terminé, wip = en cours
   order: 3               # position dans la liste
   featured: false        # true = affiché sur l'accueil (3 projets maximum)
   problem: "Le problème métier, en 3 ou 4 phrases."
   stack: ["Python", "SQL"]
   architecture:          # les étapes du schéma, dans l'ordre
     - step: "Extraction"
       tool: "API"
   results:               # 3 résultats chiffrés maximum
     - value: "95 %"
       label: "ce que mesure ce chiffre"
   links:
     code: "https://github.com/Yoannlcf/mon-depot"
     demo: "https://..."  # facultatif
     doc: "/docs/ma-doc.pdf"  # facultatif, PDF à mettre dans public/docs/
   cover: "../../../assets/ma-capture.png"  # facultatif, image dans src/assets/
   coverAlt: "Description de l'image pour les lecteurs d'écran"
   ```

3. Sous l'en-tête, écrire en Markdown les choix techniques et ce que j'ai appris.
4. Créer le même fichier, traduit, dans `src/content/projects/en/`.
5. `npm run dev` pour vérifier, puis `git add`, `git commit`, `git push`.

Si un champ manque ou est mal écrit, `npm run build` s'arrête et indique lequel : c'est le rôle de `content.config.ts`.

## 4. Ajouter une note technique

1. Créer `src/content/notes/fr/mon-sujet.md` :

   ```markdown
   ---
   title: "Mon titre"
   description: "Une ou deux phrases de résumé (utilisées aussi pour Google)."
   date: 2027-01-15
   tags: ["dbt", "SQL"]
   draft: false   # true = la note n'est pas publiée
   ---

   Le texte en Markdown, avec des titres `##`, des listes et du code.
   ```

2. La traduction anglaise va dans `src/content/notes/en/mon-sujet.md`, avec le même nom de fichier. Si elle n'existe pas, la note n'apparaît simplement pas en anglais.

## 5. Ajouter le CV

1. Mettre le PDF dans `public/cv/cv-yoann-lehong-cheffson.pdf`.
2. Dans `src/consts.ts`, passer `cvAvailable` à `true`.

Le bouton CV de l'accueil pointera alors directement sur le PDF.

## 6. Mise en ligne (la première fois)

1. Sur GitHub, créer un dépôt **public** nommé exactement `Yoannlcf.github.io`, sans README.
2. Dans ce dossier :

   ```bash
   git init
   git add .
   git commit -m "First version of the portfolio"
   git branch -M main
   git remote add origin https://github.com/Yoannlcf/Yoannlcf.github.io.git
   git push -u origin main
   ```

3. Sur GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
4. Onglet **Actions** : le workflow « Deploy to GitHub Pages » tourne (environ 1 minute). Quand il est vert, le site est en ligne sur https://yoannlcf.github.io.

Ensuite, chaque `git push` sur `main` met le site à jour tout seul.

## 7. Vérifier la qualité

Dans Chrome : clic droit → Inspecter → onglet **Lighthouse** → Analyze page load. Le site doit rester au-dessus de 95 dans les quatre catégories.
