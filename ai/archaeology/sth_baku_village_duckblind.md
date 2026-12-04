# Ba'ku Duck Blind Mission

- **Type:** Archaeological site
- **ID:** `sth_baku_village_duckblind`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_baku_village_duckblind](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_baku_village_duckblind)

## Description

A joint venture to investigate the mysterious properties on the planet Ba'ku.

## Stats

- **Stages:** 4
- **Max instances:** not limited in the data
- **Picture:** `sth_GFX_evt_baku_village`
- **File:** `STH_baku_village.txt`

## Stages (4)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [Setting up the Duckblind](https://www.stnewhorizons.org/ai/events/STH_sona_story.10.md) (`STH_sona_story.10`) (difficulty 1, icon `GFX_archaeology_runes_F1`)
- Stage 2: event [Into the field](https://www.stnewhorizons.org/ai/events/STH_sona_story.11.md) (`STH_sona_story.11`) (difficulty 3, icon `GFX_archaeology_runes_F2`)
- Stage 3: event [Holoship](https://www.stnewhorizons.org/ai/events/STH_sona_story.12.md) (`STH_sona_story.12`) (difficulty 4, icon `GFX_archaeology_runes_F3`)
- Stage 4: event [Insurrection](https://www.stnewhorizons.org/ai/events/STH_sona_story.13.md) (`STH_sona_story.13`) (difficulty 5, icon `GFX_archaeology_runes_F4`) - leads to: [Scientist gone rogue](https://www.stnewhorizons.org/ai/events/STH_sona_story.14.md) (`STH_sona_story.14`), [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)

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
    - RANDOM EVENTS: Sth Insurrection Random Events

---

[Archaeological sites index](https://www.stnewhorizons.org/ai/archaeology/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
