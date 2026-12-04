# Potential Iconian Site Found

- **Type:** Archaeological site
- **ID:** `sth_iconian_dig_site_03_category`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_iconian_dig_site_03_category](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_iconian_dig_site_03_category)

## Description

Local archeologists have uncovered the potential ruins of a former Iconian site of interest. We should investigate.

## Stats

- **Stages:** 3
- **Max instances:** not limited in the data
- **Picture:** `sth_GFX_evt_iconianGateway`
- **File:** `STH_iconian_dig_sites.txt`

## Stages (3)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [Ancient Ruins](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.19.md) (`sth_iconian_crisis.19`) (difficulty 3, icon `GFX_archaeology_runes_B1`)
- Stage 2: event [The Jungle Cleared](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.20.md) (`sth_iconian_crisis.20`) (difficulty 4, icon `GFX_archaeology_runes_B2`)
- Stage 3: event [An Iconian Site!](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.21.md) (`sth_iconian_crisis.21`) (difficulty 5, icon `GFX_archaeology_runes_B3`) - leads to: [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md)

## Weight (how likely the site is to spawn)

- Base priority: 0

## Visible (who can see the site)

- Default Site Visible Trigger: **yes**

## Allow (who may excavate)

- The leader exists
- **The leader:**
  - Leader Class: Scientist

## On roll failed (what happens on a failed excavation roll)

- **The source:**
  - **Standard Archaeological Site On Roll Failed:**
    - RANDOM EVENTS: Sth All Random Events

---

[Archaeological sites index](https://www.stnewhorizons.org/ai/archaeology/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
