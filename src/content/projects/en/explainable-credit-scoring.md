---
title: "Explainable credit scoring"
summary: "A model that estimates the probability that a client defaults on their credit card, and explains every decision, as banking regulation requires."
status: wip
order: 2
featured: true
problem: "A bank must estimate its clients' default risk, but it must also be able to justify every credit refusal, to the client and to the regulator. An accurate but opaque model is not enough. The project starts from a public dataset of 30,000 credit card clients (UCI, Taiwan) and aims for a model compared with a simple baseline, calibrated, and explained client by client."
stack: ["Python", "pandas", "DuckDB", "scikit-learn", "LightGBM", "SHAP", "MLflow", "FastAPI", "pytest", "GitHub Actions"]
architecture:
  - step: "Data"
    tool: "Tested download → Parquet"
  - step: "Quality"
    tool: "10 named checks"
  - step: "Analysis"
    tool: "DuckDB SQL on Parquet"
  - step: "Models"
    tool: "Logistic, then LightGBM"
  - step: "Explanations"
    tool: "SHAP (global and per client)"
  - step: "Serving"
    tool: "MLflow + FastAPI"
results:
  - value: "22.1%"
    label: "default rate over 30,000 clients, after 10 quality checks all passing"
  - value: "× 5"
    label: "default risk two months behind on payments (69.1% vs 13.8% when on time)"
  - value: "0"
    label: "sensitive attributes in the model: sex is excluded and kept only for the fairness audit"
links:
  code: "https://github.com/Yoannlcf/explainable-credit-scoring"
---

### Project status

- ✅ Tested data download, GitHub Actions CI from day one.
- ✅ Cleaning: undocumented codes grouped, 10 named quality checks. The clean file is only written if every check passes.
- ✅ Exploratory analysis in SQL: recent payment behaviour is by far the strongest signal.
- 🔄 Baseline model: logistic regression, measured with AUC and Gini.
- ⏳ Calibration and decision threshold, LightGBM, MLflow tracking, SHAP explanations, FastAPI, Docker.

### What I am learning

- **What a default is in banking**: 90 days past due under the European Banking Authority definition, and expected loss = PD × LGD × EAD.
- **Accuracy is misleading on imbalanced classes.** A model that predicts "nobody defaults" is already 78% accurate. That is why we measure AUC and Gini.
- **Fairness is decided before the model.** Excluding sex from the features is an explicit choice, documented in the README. I keep it aside to check afterwards that the model does not discriminate.
