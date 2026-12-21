---
title: "Questions-réponses sur les rapports annuels du CAC 40"
summary: "Un système RAG qui répond en français aux questions sur les rapports annuels 2025 de cinq entreprises du CAC 40, cite la page de chaque réponse, refuse quand l'information n'y est pas, et mesure combien de fois il a raison."
status: done
order: 3
featured: true
problem: "Un document d'enregistrement universel fait plusieurs centaines de pages (de 492 à 936 dans ce projet), et un analyste n'y cherche souvent qu'un chiffre. Un système RAG retrouve d'abord les bons passages, puis demande à un modèle de langage de répondre uniquement à partir d'eux, en citant ses sources. Le construire n'est pas le plus dur : le plus dur est de prouver que ses réponses sont fiables. Le projet couvre les rapports 2025 de BNP Paribas, AXA, TotalEnergies, LVMH et Safran (3 209 pages) et inclut dès le départ un jeu d'évaluation de 29 questions, dont 3 pièges dont la réponse n'est pas dans les rapports."
stack: ["Python", "PyMuPDF", "DuckDB", "BM25", "sentence-transformers", "Cross-encoder", "Claude API", "Pydantic", "Streamlit", "pytest", "GitHub Actions", "Docker"]
architecture:
  - step: "Ingestion"
    tool: "PDF → texte page par page (PyMuPDF)"
  - step: "Découpage"
    tool: "14 104 extraits, en-têtes et pieds retirés"
  - step: "Recherche hybride"
    tool: "BM25 + embeddings dans DuckDB, fusion RRF"
  - step: "Reranking"
    tool: "Cross-encoder multilingue local"
  - step: "Réponse"
    tool: "Claude, sortie structurée, pages citées"
  - step: "Évaluation"
    tool: "Justesse, citations, refus, coût"
results:
  - value: "20 / 23"
    label: "réponses justes sur les chiffres, noms et dates du jeu d'évaluation (17 avant le reranking), et 3 / 3 sur les questions ouvertes"
  - value: "3 / 3"
    label: "refus corrects sur les questions pièges : le modèle dit que l'information manque au lieu d'inventer un chiffre"
  - value: "0,02 $"
    label: "par question avec Claude Opus 5.5 ; chaque réponse est enregistrée, et les scores se recalculent sans rien repayer"
links:
  code: "https://github.com/Yoannlcf/cac40-annual-reports-rag"
  demo: "https://cac40-rag-yoann.streamlit.app/"
  doc: "/docs/cac40-rag-documentation.pdf"
cover: "../../../assets/cac40-rag-demo.png"
coverAlt: "La démo : une question sur BNP Paribas, la réponse enregistrée pendant l'évaluation et les pages citées."
---

### Où en est le projet

- **V1 terminée** : ingestion des PDF, découpage, recherche hybride, reranking, génération avec citations, évaluation chiffrée, application Streamlit, 52 tests dans la CI à chaque push, image Docker construite par la CI.
- **Démo en ligne** sans clé API : elle montre les réponses enregistrées pendant l'évaluation et les scores question par question. Les questions en direct tournent en local ou dans Docker.
- **Limite connue** : l'évaluation cherche dans le rapport de l'entreprise concernée, comme dans l'application quand on choisit une société. La recherche dans les cinq rapports à la fois fonctionne, mais je ne l'ai pas encore mesurée.

### Les choix techniques

- **Deux recherches plutôt qu'une.** BM25 retrouve les chiffres exacts (« 12 225 »), les embeddings retrouvent les reformulations (« Qui dirige… » pour « Directeur Général »). La fusion RRF les combine sur les rangs, sans comparer des scores d'échelles différentes : une bonne page arrive dans le top 5 pour 88 % des questions, contre 81 % pour la meilleure méthode seule.
- **Un reranking local et léger.** Un cross-encoder relit les 30 meilleurs extraits avec la question. Le petit modèle MiniLM fait aussi bien que le grand BGE sur ce corpus, en étant 9 fois plus rapide.
- **Des pages qui ne peuvent pas être inventées.** Le modèle renvoie une sortie structurée (trouvé ou non, réponse, numéros d'extraits) ; c'est le code, pas le modèle, qui transforme ces numéros en pages.
- **Une démo sans secret.** Sans base de données, l'application passe d'elle-même en mode démo : aucune clé API ni texte des rapports n'est publié.

### Ce que j'apprends

- **Mesurer ce que le modèle reçoit vraiment.** La recherche par page annonçait 88 %, mais le modèle n'avait la bonne page dans ses 6 extraits que pour 21 questions sur 26. Une mesure dédiée l'a montré, et le reranking l'a portée à 24.
- **Vérifier le jeu d'évaluation lui-même.** Une réponse juste était comptée fausse parce que le même chiffre figure sur plusieurs pages : les pages attendues ont été élargies et vérifiées avant de noter les réponses.
- **Lire les échecs.** Les 3 erreurs restantes viennent toutes de la recherche (mauvais extrait, mots différents entre question et rapport), pas du modèle, qui n'a inventé aucun chiffre.
- **Une règle de nettoyage peut détruire des données.** Le premier filtre d'en-têtes effaçait des montants de tableaux qui ressemblaient à des numéros de page : un test le vérifie désormais.
