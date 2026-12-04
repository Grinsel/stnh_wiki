# The Missing Flight Recorder

- **Type:** Archaeological site
- **ID:** `lembatta_acheron_flight_recorder`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=lembatta_acheron_flight_recorder](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=lembatta_acheron_flight_recorder)

## Description

A lost Acheron shuttle has been found in a decaying orbit above Onferin, carrying a final record of the evacuation.

## Stats

- **Stages:** 3
- **Max instances:** 1 (how many of these sites can exist at once)
- **Picture:** `sth_GFX_evt_lembatta_cluster`
- **File:** `STH_lembatta_dig_sites.txt`

## Stages (3)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [STH_lembatta_dig.4.name](https://www.stnewhorizons.org/ai/events/STH_lembatta_dig.4.md) (`STH_lembatta_dig.4`) (difficulty 2, icon `GFX_archaeology_runes_F1`)
- Stage 2: event [STH_lembatta_dig.5.name](https://www.stnewhorizons.org/ai/events/STH_lembatta_dig.5.md) (`STH_lembatta_dig.5`) (difficulty 3, icon `GFX_archaeology_runes_F2`)
- Stage 3: event [STH_lembatta_dig.6.name](https://www.stnewhorizons.org/ai/events/STH_lembatta_dig.6.md) (`STH_lembatta_dig.6`) (difficulty 4, icon `GFX_archaeology_runes_F3`)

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
