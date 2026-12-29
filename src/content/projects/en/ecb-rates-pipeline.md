---
title: "ECB rates pipeline"
summary: "An end-to-end data pipeline that collects euro exchange rates and the three ECB key interest rates every weekday, checks them, transforms them with dbt and publishes them in an online dashboard."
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
    tool: "8 SQL checks"
  - step: "Transform"
    tool: "dbt (staging → marts)"
  - step: "Serve"
    tool: "Streamlit dashboard"
orchestration:
  step: "Orchestrate"
  tool: "Prefect, started every weekday by GitHub Actions"
results:
  - value: "26"
    label: "automated data checks (8 SQL checks and 18 dbt tests)"
  - value: "39"
    label: "pytest tests run by GitHub Actions CI on every push"
  - value: "−3.34%"
    label: "largest daily move detected: the yen on 5 August 2024 (carry-trade unwind)"
links:
  code: "https://github.com/Yoannlcf/ecb-rates-pipeline"
  demo: "https://ecb-rates-yoann.streamlit.app/"
  doc: "/docs/ecb-pipeline-documentation.pdf"
cover: "../../../assets/ecb-dashboard.png"
coverAlt: "The online dashboard: latest euro exchange rates and their evolution since January 2024, rebased to 100."
---

### Technical choices

- **DuckDB** instead of a database server: an analytical database in a single file, fast on time series and free to host.
- **Quality checks before dbt.** The 8 SQL checks (duplicates, nulls, negative rates, gaps longer than 5 days, moves above 5%, freshness, order of the key rates) run before the transformation. If one fails, the pipeline stops: no model is built on bad data.
- **ASOF JOIN** to match each exchange rate with the key rates in force on that day, without copying them onto every date.
- **Automatic retries**: both extractions run in parallel and are retried 3 times, 60 seconds apart, if the API fails.
- **A daily run without my computer.** Every weekday, after the ECB publishes its rates, GitHub Actions runs the flow on a new machine, then publishes the database that the dashboard reads. If a step fails, nothing is published: the dashboard keeps the last good version.

### What I learned

- **A test must be able to fail.** Each quality check is tested twice: it must pass on clean data and fail on a deliberately broken row. That is what proves it is useful.
- **Always test dependencies in a fresh environment.** Adding dbt created a version conflict with my `requirements.txt` that was invisible on my machine but blocking elsewhere.
- **A policy rate alone does not explain an exchange rate.** The ECB cut its rate eight times between June 2024 and June 2025, yet the euro rose against the dollar. What matters is the gap with US rates: that is the project's next step.
- **Documentation is part of the delivery.** The project has 20 pages of technical documentation written in LaTeX (in French), with an architecture diagram.
