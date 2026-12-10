---
title: "dbt sur DuckDB en une séance"
description: "Comment j'ai ajouté dbt à mon pipeline BCE en une heure : staging, marts, tests, et le conflit de dépendances qui m'a appris à toujours tester dans un environnement neuf."
date: 2026-12-08
tags: ["dbt", "DuckDB", "SQL", "data quality"]
---

Mon pipeline des taux de la BCE chargeait déjà des tables brutes dans DuckDB. Il me manquait une couche de transformation propre, versionnée et testée. C'est exactement le rôle de **dbt**.

## dbt en une phrase

dbt exécute des fichiers `SELECT` dans le bon ordre et en fait des tables ou des vues. Chaque modèle référence les autres avec `ref()`, ce qui permet à dbt de construire le graphe de dépendances tout seul.

## L'installation

J'ai utilisé **dbt Core** avec l'adaptateur **dbt-duckdb**, installés avec pip. Le fichier `profiles.yml` indique simplement le chemin de la base :

```yaml
ecb_rates:
  target: dev
  outputs:
    dev:
      type: duckdb
      path: "{{ env_var('DUCKDB_PATH', '../data/ecb.duckdb') }}"
```

La variable d'environnement permet d'utiliser le même projet en local et dans Docker.

## Deux couches

- **Staging** (vues) : une vue par table brute. On type les colonnes, on renomme, on nettoie. Rien de plus.
- **Marts** (tables) : ce que lit le dashboard. `fct_daily_rates` contient une ligne par jour et par devise, avec la variation journalière (`LAG`) et le taux directeur en vigueur (`ASOF JOIN`). `agg_yearly_volatility` calcule la volatilité annualisée.

```sql
-- models/marts/fct_daily_rates.sql (extrait)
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

## Les tests

dbt teste les données à chaque `dbt build` : `unique` et `not_null` sur les clés, `accepted_values` sur les devises, et un test personnalisé qui refuse toute variation journalière de plus de 5 %. Au total, 14 tests, et le premier build affichait `PASS=18` (4 modèles et 14 tests).

## Le piège : les dépendances

Mon `requirements.txt` figeait toutes les versions. En ajoutant dbt, pip a refusé d'installer certaines dépendances communes. Sur ma machine, tout semblait marcher, parce que l'environnement existait déjà.

La leçon : **toujours tester le fichier de dépendances complet dans un environnement virtuel neuf**, puis lancer `pip check`. C'est maintenant une étape systématique de mes projets.

## Ce que ça change

Avant, la logique SQL était dispersée dans des scripts. Maintenant, chaque table a un fichier, des tests, une documentation générée (`dbt docs`) et un graphe de lignage. C'est ce qu'un data engineer attend de trouver en arrivant sur un projet.
