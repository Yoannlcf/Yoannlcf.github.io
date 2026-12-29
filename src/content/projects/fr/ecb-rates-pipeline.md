---
title: "Pipeline des taux de la BCE"
summary: "Un pipeline de données complet qui collecte chaque jour ouvré les taux de change de l'euro et les trois taux directeurs de la BCE, les contrôle, les transforme avec dbt et les publie dans un dashboard en ligne."
status: done
order: 1
featured: true
problem: "Les données de la Banque centrale européenne sont publiques mais brutes : une API par jeu de données, des formats différents, des jours sans cotation et aucune garantie de qualité. Je voulais un pipeline qui les récupère seul, refuse les données douteuses avant de les transformer, et produise des tables propres et testées pour l'analyse : exactement ce qu'on attend d'un pipeline dans une banque."
stack: ["Python", "SQL", "DuckDB", "dbt", "Prefect", "Docker", "pytest", "GitHub Actions", "Streamlit"]
architecture:
  - step: "Extraction"
    tool: "API BCE (Python, requests)"
  - step: "Chargement"
    tool: "DuckDB"
  - step: "Contrôle qualité"
    tool: "8 contrôles SQL"
  - step: "Transformation"
    tool: "dbt (staging → marts)"
  - step: "Restitution"
    tool: "Dashboard Streamlit"
orchestration:
  step: "Orchestration"
  tool: "Prefect, lancé chaque jour ouvré par GitHub Actions"
results:
  - value: "26"
    label: "contrôles automatiques sur les données (8 contrôles SQL et 18 tests dbt)"
  - value: "39"
    label: "tests pytest lancés par la CI GitHub Actions à chaque push"
  - value: "−3,34 %"
    label: "plus forte variation journalière détectée : le yen le 5 août 2024 (débouclage du carry trade)"
links:
  code: "https://github.com/Yoannlcf/ecb-rates-pipeline"
  demo: "https://ecb-rates-yoann.streamlit.app/"
  doc: "/docs/ecb-pipeline-documentation.pdf"
cover: "../../../assets/ecb-dashboard.png"
coverAlt: "Le dashboard en ligne : derniers taux de change de l'euro et leur évolution en base 100 depuis janvier 2024."
---

### Les choix techniques

- **DuckDB** plutôt qu'un serveur de base de données : une base analytique dans un simple fichier, rapide sur des séries temporelles et gratuite à héberger.
- **Les contrôles qualité avant dbt.** Les 8 contrôles SQL (doublons, valeurs nulles, taux négatifs, trous de plus de 5 jours, variations de plus de 5 %, fraîcheur, ordre des taux directeurs) tournent avant la transformation. Si l'un échoue, le pipeline s'arrête : aucun modèle n'est construit sur des données fausses.
- **ASOF JOIN** pour associer chaque taux de change aux taux directeurs en vigueur ce jour-là, sans avoir à les recopier sur tous les jours.
- **Relances automatiques** : les deux extractions tournent en parallèle et sont relancées 3 fois, à 60 secondes d'intervalle, si l'API ne répond pas.
- **Une exécution quotidienne sans mon ordinateur.** Chaque jour ouvré, après la publication de la BCE, GitHub Actions lance le flow sur une machine neuve, puis publie la base que lit le dashboard. Si une étape échoue, rien n'est publié : le dashboard garde la dernière bonne version.

### Ce que j'ai appris

- **Un test doit pouvoir échouer.** Chaque contrôle qualité est testé deux fois : il doit passer sur des données propres et échouer sur une ligne volontairement cassée. C'est ce qui prouve qu'il sert à quelque chose.
- **Toujours tester les dépendances dans un environnement neuf.** Ajouter dbt a créé un conflit de versions avec mon `requirements.txt`, invisible sur ma machine mais bloquant ailleurs.
- **Un taux directeur seul n'explique pas un taux de change.** La BCE a baissé ses taux huit fois entre juin 2024 et juin 2025, et pourtant l'euro a monté face au dollar. Ce qui compte, c'est l'écart avec les taux américains : c'est la prochaine piste du projet.
- **Documenter, c'est aussi livrer.** Le projet a une documentation technique de 20 pages en LaTeX, avec un schéma d'architecture.
