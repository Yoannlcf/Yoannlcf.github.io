---
title: "ECB rates pipeline"
summary: "An end-to-end data pipeline that collects daily euro exchange rates and the ECB policy rate, checks them, transforms them with dbt and publishes them in an online dashboard."
status: done
order: 1
featured: true
problem: "European Central Bank data is public but raw: one API per dataset, different formats, days without quotes and no quality guarantee. I wanted a pipeline that fetches it on its own, rejects suspicious data before transforming it, and produces clean, tested tables for analysis: exactly what a bank expects from a data pipeline."
stack: ["Python", "SQL", "DuckDB", "dbt", "Prefect", "Docker", "pytest", "GitHub Actions", "Streamlit"]
architecture:
  - step: "Extract"
    tool: "ECB API (Python, requests)"
  - step: "Load"
    tool: "DuckDB"
  - step: "Quality gate"
    tool: "6 SQL checks"
  - step: "Transform"
    tool: "dbt (staging → marts)"
  - step: "Serve"
    tool: "Streamlit dashboard"
orchestration:
  step: "Orchestrate"
  tool: "Prefect (automatic retries)"
results:
  - value: "20"
    label: "automated data checks (6 SQL checks and 14 dbt tests)"
  - value: "16"
    label: "pytest tests run by GitHub Actions CI on every push"
  - value: "−3.34%"
    label: "largest daily move detected: the yen on 5 August 2024 (carry-trade unwind)"
links:
  code: "https://github.com/Yoannlcf/ecb-rates-pipeline"
  demo: "https://ecb-rates-yoann.streamlit.app/"
  doc: "/docs/ecb-pipeline-documentation.pdf"
cover: "../../../assets/ecb-dashboard.png"
coverAlt: "The online dashboard: euro exchange rates rebased to 100, volatility and the ECB deposit rate."
---

### Technical choices

- **DuckDB** instead of a database server: an analytical database in a single file, fast on time series and free to host.
- **Quality checks before dbt.** In the Prefect flow, the 6 SQL checks (duplicates, nulls, negative rates, gaps longer than 5 days, moves above 5%, freshness) run before the transformation. If one fails, the flow stops: no model is built on bad data.
- **ASOF JOIN** to match each exchange rate with the policy rate in force on that day, without copying the policy rate onto every date.
- **Automatic retries**: both extractions run in parallel and are retried 3 times, 60 seconds apart, if the API fails.
- **A schedule that still depends on my computer.** The flow is set for every weekday at 5 pm, but it only starts if my machine is on. Online, the dashboard itself collects the data again when it is more than 12 hours old. Next step: a scheduled run with GitHub Actions.

### What I learned

- **A test must be able to fail.** Each quality check is tested twice: it must pass on clean data and fail on a deliberately broken row. That is what proves it is useful.
- **Always test dependencies in a fresh environment.** Adding dbt created a version conflict with my `requirements.txt` that was invisible on my machine but blocking elsewhere.
- **A policy rate alone does not explain an exchange rate.** The ECB cut its rate eight times between June 2024 and June 2025, yet the euro rose against the dollar. What matters is the gap with US rates: that is the project's next step.
- **Documentation is part of the delivery.** The project has 19 pages of technical documentation written in LaTeX (in French), with an architecture diagram.
