# Ancient Ruins Found

- **Type:** Archaeological site
- **ID:** `sth_iconian_dig_site_04_category`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_iconian_dig_site_04_category](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_iconian_dig_site_04_category)

## Description

A faint energy signature is emanating from the surface of this world. We should investigate more thoroughly.

## Stats

- **Stages:** 5
- **Max instances:** not limited in the data
- **Picture:** `sth_GFX_evt_iconianGateway`
- **File:** `STH_iconian_dig_sites.txt`

## Stages (5)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [Collapsed Rocks](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.22.md) (`sth_iconian_crisis.22`) (difficulty 5, icon `GFX_archaeology_runes_B1`)
- Stage 2: event [Hidden Entrance](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.23.md) (`sth_iconian_crisis.23`) (difficulty 5, icon `GFX_archaeology_runes_B2`)
- Stage 3: event [Strange Device](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.24.md) (`sth_iconian_crisis.24`) (difficulty 4, icon `GFX_archaeology_runes_B3`)
- Stage 4: event [Underground Complex](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.25.md) (`sth_iconian_crisis.25`) (difficulty 4, icon `GFX_archaeology_runes_B4`)
- Stage 5: event [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.26.md) (`sth_iconian_crisis.26`) (difficulty 3, icon `GFX_archaeology_runes_B5`) - leads to: [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md)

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
