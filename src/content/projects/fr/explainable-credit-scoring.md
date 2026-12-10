---
title: "Scoring de crédit explicable"
summary: "Un modèle qui estime la probabilité qu'un client fasse défaut sur sa carte de crédit, et qui explique chaque décision, comme l'exige la réglementation bancaire."
status: wip
order: 2
featured: true
problem: "Une banque doit estimer le risque de défaut de ses clients, mais elle doit aussi pouvoir justifier chaque refus de crédit, au client comme au régulateur. Un modèle performant mais opaque ne suffit pas. Le projet part d'un jeu de données public de 30 000 clients de cartes de crédit (UCI, Taïwan) et vise un modèle comparé à une référence simple, calibré, et expliqué client par client."
stack: ["Python", "pandas", "DuckDB", "scikit-learn", "LightGBM", "SHAP", "MLflow", "FastAPI", "pytest", "GitHub Actions"]
architecture:
  - step: "Données"
    tool: "Téléchargement testé → Parquet"
  - step: "Qualité"
    tool: "10 contrôles nommés"
  - step: "Analyse"
    tool: "SQL DuckDB sur Parquet"
  - step: "Modèles"
    tool: "Logistique, puis LightGBM"
  - step: "Explications"
    tool: "SHAP (global et par client)"
  - step: "Service"
    tool: "MLflow + API FastAPI"
results:
  - value: "22,1 %"
    label: "taux de défaut sur 30 000 clients, après 10 contrôles qualité tous au vert"
  - value: "× 5"
    label: "risque de défaut avec 2 mois de retard de paiement (69,1 % contre 13,8 % à l'heure)"
  - value: "0"
    label: "variable sensible dans le modèle : le sexe est exclu et gardé pour l'audit d'équité"
links:
  code: "https://github.com/Yoannlcf/explainable-credit-scoring"
---

### Où en est le projet

- ✅ Téléchargement des données testé, CI GitHub Actions dès le premier jour.
- ✅ Nettoyage : codes non documentés regroupés, 10 contrôles qualité nommés. Le fichier propre n'est écrit que si tout passe.
- ✅ Analyse exploratoire en SQL : le comportement de paiement récent est de loin le meilleur signal.
- 🔄 Modèle de référence : régression logistique, mesurée en AUC et en Gini.
- ⏳ Calibration et seuil de décision, LightGBM, suivi MLflow, explications SHAP, API FastAPI, Docker.

### Ce que j'apprends

- **Ce qu'est un défaut en banque** : 90 jours d'impayé selon la définition de l'Autorité bancaire européenne, et la perte attendue = PD × LGD × EAD.
- **L'exactitude trompe sur des classes déséquilibrées.** Un modèle qui prédit « personne ne fait défaut » a déjà 78 % d'exactitude. C'est pour ça qu'on mesure l'AUC et le Gini.
- **L'équité se décide avant le modèle.** Exclure le sexe des variables est un choix explicite, documenté dans le README. Je le garde à part pour vérifier après coup que le modèle ne discrimine pas.
