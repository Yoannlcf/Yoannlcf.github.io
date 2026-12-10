---
title: "dbt on DuckDB in one session"
description: "How I added dbt to my ECB pipeline in one hour: staging, marts, tests, and the dependency conflict that taught me to always test in a fresh environment."
date: 2026-12-08
tags: ["dbt", "DuckDB", "SQL", "data quality"]
---

My ECB rates pipeline already loaded raw tables into DuckDB. What it lacked was a clean, versioned and tested transformation layer. That is exactly what **dbt** is for.

## dbt in one sentence

dbt runs `SELECT` files in the right order and turns them into tables or views. Each model references the others with `ref()`, so dbt builds the dependency graph on its own.

## Setup

I used **dbt Core** with the **dbt-duckdb** adapter, installed with pip. The `profiles.yml` file simply points to the database:

```yaml
ecb_rates:
  target: dev
  outputs:
    dev:
      type: duckdb
      path: "{{ env_var('DUCKDB_PATH', '../data/ecb.duckdb') }}"
```

The environment variable lets the same project run locally and in Docker.

## Two layers

- **Staging** (views): one view per raw table. Type the columns, rename, clean. Nothing more.
- **Marts** (tables): what the dashboard reads. `fct_daily_rates` has one row per day and currency, with the daily change (`LAG`) and the policy rate in force (`ASOF JOIN`). `agg_yearly_volatility` computes annualised volatility.

```sql
-- models/marts/fct_daily_rates.sql (excerpt)
WITH rates AS (
    SELECT
        rate_date,
        currency,
        rate,
        LAG(rate) OVER (PARTITION BY currency ORDER BY rate_date) AS prev_rate
    FROM {{ ref('stg_exchange_rates') }}
)
SELECT
    fx.rate_date,
    fx.currency,
    fx.rate,
    ROUND(100 * (fx.rate - fx.prev_rate) / fx.prev_rate, 4) AS pct_change,
    ir.deposit_rate
FROM rates AS fx
ASOF LEFT JOIN {{ ref('stg_interest_rates') }} AS ir
    ON fx.rate_date >= ir.rate_date
```

## Tests

dbt tests the data on every `dbt build`: `unique` and `not_null` on keys, `accepted_values` on currencies, and a custom test that rejects any daily move above 5%. That is 14 tests, and the first build showed `PASS=18` (4 models and 14 tests).

## The trap: dependencies

My `requirements.txt` pinned every version. When I added dbt, pip refused to install some shared dependencies. On my machine everything seemed fine, because the environment already existed.

The lesson: **always test the full dependency file in a fresh virtual environment**, then run `pip check`. It is now a standard step in my projects.

## What it changes

Before, the SQL logic was spread across scripts. Now every table has a file, tests, generated documentation (`dbt docs`) and a lineage graph. That is what a data engineer expects to find when joining a project.
