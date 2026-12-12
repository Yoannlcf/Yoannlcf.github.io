---
title: "Scoring de crédit explicable"
summary: "Un modèle qui estime la probabilité qu'un client fasse défaut sur sa carte de crédit, explique chaque décision en langage clair et répond à travers une API dans Docker."
status: done
order: 2
featured: true
problem: "Une banque doit estimer le risque de défaut de ses clients, mais elle doit aussi pouvoir justifier chaque refus de crédit, au client comme au régulateur. Un modèle performant mais opaque ne suffit pas. Le projet part d'un jeu de données public de 30 000 clients de cartes de crédit (UCI, Taïwan). Il compare un modèle avancé à une référence simple, vérifie que ses probabilités sont fiables, choisit un seuil selon le coût des erreurs, et explique chaque décision client par client."
stack: ["Python", "pandas", "DuckDB", "scikit-learn", "LightGBM", "SHAP", "MLflow", "FastAPI", "Docker", "pytest", "GitHub Actions"]
architecture:
  - step: "Données"
    tool: "Téléchargement testé → Parquet"
  - step: "Qualité"
    tool: "10 contrôles nommés"
  - step: "Modèles"
    tool: "Logistique, puis LightGBM (CV 5 plis)"
  - step: "Suivi"
    tool: "MLflow (paramètres, métriques, modèles)"
  - step: "Explications"
    tool: "SHAP (global et par client)"
  - step: "Service"
    tool: "API FastAPI + démo, Docker sur Render"
results:
  - value: "0,78"
    label: "d'AUC sur le jeu de test avec LightGBM (Gini 0,56), contre 0,71 pour la régression logistique de référence"
  - value: "69,6 %"
    label: "des défauts détectés avec un seuil choisi selon le coût des erreurs (un défaut coûte 5 fois plus qu'un bon client refusé)"
  - value: "100 %"
    label: "des décisions expliquées : l'API renvoie la probabilité, la décision et les raisons principales en anglais clair"
links:
  code: "https://github.com/Yoannlcf/explainable-credit-scoring"
  demo: "https://explainable-credit-scoring.onrender.com"
  doc: "/docs/credit-scoring-documentation.pdf"
cover: "../../../assets/credit-shap-summary.png"
coverAlt: "Ce qui pousse le risque prédit (valeurs SHAP sur le jeu de test) : le retard de paiement du dernier mois domine, suivi du plafond de crédit."
---

### Où en est le projet

- ✅ **V1 terminée** : données, contrôles qualité, deux modèles, calibration, seuil de décision, suivi MLflow, explications SHAP, API FastAPI et image Docker. Tout le pipeline se relance en une commande, et 55 tests tournent dans la CI à chaque push.
- ✅ **V2** : audit d'équité (sexe, âge), surveillance de la dérive (PSI), registre de modèles MLflow avec règle champion / challenger, et **démo en ligne** où l'on score un client et lit les raisons de la décision.
- ✅ **Documentation technique** de 23 pages en LaTeX : architecture, choix, résultats, limites et pièges rencontrés.

### Les choix techniques

- **Une référence avant le modèle avancé.** La régression logistique donne le niveau à battre. LightGBM gagne 0,15 de Gini, surtout parce qu'il capte un saut que la droite ne voit pas : un mois de retard ajoute peu de risque, deux mois le font exploser.
- **Des probabilités fiables, pas seulement un classement.** Le score de Brier et la courbe de calibration montrent que LightGBM annonce des probabilités proches de la réalité (2,7 points d'écart au plus par décile), ce que la logistique ne fait pas.
- **Un seuil métier plutôt que 0,5.** Le seuil de 0,18 est choisi sur la validation croisée pour minimiser le coût des erreurs, sans jamais regarder le jeu de test. Il accepte 62 % des clients et détecte 69,6 % des défauts.
- **Des variables sensibles exclues.** Le sexe, la situation familiale et le niveau d'études sont retirés du modèle : les retirer ne coûte que 0,003 de Gini. L'âge reste : l'audit d'équité montre que le retirer creuserait l'écart au détriment des moins de 25 ans.

### Ce que j'apprends

- **Ce qu'est un défaut en banque** : 90 jours d'impayé selon l'Autorité bancaire européenne, et la perte attendue = PD × LGD × EAD.
- **L'exactitude trompe sur des classes déséquilibrées.** Un modèle qui prédit « personne ne fait défaut » a déjà 78 % d'exactitude. C'est pour ça qu'on mesure l'AUC, le Gini et le KS.
- **Une explication doit pouvoir se vérifier.** Les valeurs SHAP s'additionnent exactement jusqu'au score du modèle, et un test le vérifie. Les raisons envoyées au client ne sont donc pas une approximation.
- **Une image Docker doit tourner sans droits administrateur.** L'API s'exécute avec un utilisateur dédié, et il a fallu rendre les fichiers lisibles par lui : une erreur de permission qu'on ne voit qu'au lancement du conteneur.
