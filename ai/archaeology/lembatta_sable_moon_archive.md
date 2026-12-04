# The Sable Moon Archive

- **Type:** Archaeological site
- **ID:** `lembatta_sable_moon_archive`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=lembatta_sable_moon_archive](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=lembatta_sable_moon_archive)

## Description

The preserved Acheron sensor core contains a sealed field archive from the first expedition into Lembatta.

## Stats

- **Stages:** 3
- **Max instances:** 1 (how many of these sites can exist at once)
- **Picture:** `sth_GFX_evt_lembatta_cluster2`
- **File:** `STH_lembatta_dig_sites.txt`

## Stages (3)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [The Field Archive](https://www.stnewhorizons.org/ai/events/STH_lembatta_dig.1.md) (`STH_lembatta_dig.1`) (difficulty 2, icon `GFX_archaeology_runes_F1`)
- Stage 2: event [A Ledger of Survivors](https://www.stnewhorizons.org/ai/events/STH_lembatta_dig.2.md) (`STH_lembatta_dig.2`) (difficulty 3, icon `GFX_archaeology_runes_F2`)
- Stage 3: event [The Last Safe Cache](https://www.stnewhorizons.org/ai/events/STH_lembatta_dig.3.md) (`STH_lembatta_dig.3`) (difficulty 4, icon `GFX_archaeology_runes_F3`)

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
