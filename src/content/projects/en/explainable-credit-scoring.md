---
title: "Explainable credit scoring"
summary: "A model that estimates the probability that a client defaults on their credit card, explains every decision in plain language and answers through an API in Docker."
status: done
order: 2
featured: true
problem: "A bank must estimate its clients' default risk, but it must also be able to justify every credit refusal, to the client and to the regulator. An accurate but opaque model is not enough. The project starts from a public dataset of 30,000 credit card clients (UCI, Taiwan). It compares an advanced model with a simple baseline, checks that its probabilities can be trusted, picks a threshold from the cost of errors, and explains every decision client by client."
stack: ["Python", "pandas", "DuckDB", "scikit-learn", "LightGBM", "SHAP", "MLflow", "FastAPI", "Docker", "pytest", "GitHub Actions"]
architecture:
  - step: "Data"
    tool: "Tested download → Parquet"
  - step: "Quality"
    tool: "10 named checks"
  - step: "Models"
    tool: "Logistic, then LightGBM (5-fold CV)"
  - step: "Tracking"
    tool: "MLflow (params, metrics, models)"
  - step: "Explanations"
    tool: "SHAP (global and per client)"
  - step: "Serving"
    tool: "FastAPI + demo, Docker on Render"
results:
  - value: "0.78"
    label: "test-set AUC with LightGBM (Gini 0.56), against 0.71 for the logistic regression baseline"
  - value: "69.6%"
    label: "of defaulters caught with a threshold chosen from the cost of errors (a default costs 5 times more than a refused good client)"
  - value: "100%"
    label: "of decisions explained: the API returns the probability, the decision and the main reasons in plain English"
links:
  code: "https://github.com/Yoannlcf/explainable-credit-scoring"
  demo: "https://explainable-credit-scoring.onrender.com"
  doc: "/docs/credit-scoring-documentation.pdf"
cover: "../../../assets/credit-shap-summary.png"
coverAlt: "What drives the predicted risk (SHAP values on the test set): last month's payment delay dominates, followed by the credit limit."
---

### Project status

- ✅ **V1 complete**: data, quality checks, two models, calibration, decision threshold, MLflow tracking, SHAP explanations, FastAPI and a Docker image. The whole pipeline reruns with one command, and 55 tests run in CI on every push.
- ✅ **V2**: fairness audit (sex, age), drift monitoring (PSI), MLflow model registry with a champion / challenger rule, and a **live demo** where you score a client and read the reasons behind the decision.
- ✅ **Technical documentation**: 23 pages in LaTeX (in French) covering the architecture, choices, results, limits and pitfalls.

### Technical choices

- **A baseline before the advanced model.** Logistic regression sets the bar. LightGBM gains 0.15 of Gini, mostly because it captures a jump a straight line misses: one month late adds little risk, two months late makes it soar.
- **Trustworthy probabilities, not just a ranking.** The Brier score and the calibration curve show that LightGBM's probabilities match reality (at most 2.7 points off per decile), which the logistic model does not.
- **A business threshold instead of 0.5.** The 0.18 threshold is chosen on cross-validation to minimise the cost of errors, never looking at the test set. It approves 62% of clients and catches 69.6% of defaulters.
- **Sensitive attributes excluded.** Sex, marital status and education are removed from the model, at a cost of only 0.003 of Gini. Age stays: the fairness audit shows that removing it would widen the gap against clients aged 25 and under.

### What I am learning

- **What a default is in banking**: 90 days past due under the European Banking Authority definition, and expected loss = PD × LGD × EAD.
- **Accuracy is misleading on imbalanced classes.** A model that predicts "nobody defaults" is already 78% accurate. That is why we measure AUC, Gini and KS.
- **An explanation must be checkable.** SHAP values add up exactly to the model's score, and a test checks it. The reasons given to a client are not an approximation.
- **A Docker image should run without admin rights.** The API runs as a dedicated user, and the files had to be made readable by it: a permission error that only shows up when the container starts.
