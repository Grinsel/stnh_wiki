# Seismic Activity Detected

- **Type:** Archaeological site
- **ID:** `sth_iconian_dig_site_02_category`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_iconian_dig_site_02_category](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_iconian_dig_site_02_category)

## Description

Geologists have detected unusual seismic activity in a region with no previous record of such events. The activity appears to uncovered a previously unseen dig site.

## Stats

- **Stages:** 4
- **Max instances:** not limited in the data
- **Picture:** `sth_GFX_evt_iconianGateway`
- **File:** `STH_iconian_dig_sites.txt`

## Stages (4)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [Investigating the region](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.15.md) (`sth_iconian_crisis.15`) (difficulty 3, icon `GFX_archaeology_runes_B1`)
- Stage 2: event [An Ancient Ruin](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.16.md) (`sth_iconian_crisis.16`) (difficulty 4, icon `GFX_archaeology_runes_B2`)
- Stage 3: event [Mysterious Signal](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.17.md) (`sth_iconian_crisis.17`) (difficulty 1, icon `GFX_archaeology_runes_B3`)
- Stage 4: event [Signal vanishes without a trace](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.18.md) (`sth_iconian_crisis.18`) (difficulty 5, icon `GFX_archaeology_runes_B4`) - leads to: [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md)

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
