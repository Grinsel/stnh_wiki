# Shattered Crust

- **Type:** Archaeological site
- **ID:** `STH_abronath_2_site`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=STH_abronath_2_site](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=STH_abronath_2_site)

## Description

A large breach in the crust of this planet does not appear natural.

## Stats

- **Stages:** 5
- **Max instances:** 1 (how many of these sites can exist at once)
- **Picture:** `sth_GFX_evt_undergroundTunnels`
- **File:** `STH_abronath.txt`

## Stages (5)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [Shattered Crust](https://www.stnewhorizons.org/ai/events/STH_abronath_site.201.md) (`STH_abronath_site.201`) (difficulty 3, icon `GFX_archaeology_runes_F1`)
- Stage 2: event [Shattered Crust](https://www.stnewhorizons.org/ai/events/STH_abronath_site.202.md) (`STH_abronath_site.202`) (difficulty 3, icon `GFX_archaeology_runes_F2`)
- Stage 3: event [Shattered Crust](https://www.stnewhorizons.org/ai/events/STH_abronath_site.203.md) (`STH_abronath_site.203`) (difficulty 3, icon `GFX_archaeology_runes_F3`)
- Stage 4: event [Shattered Crust](https://www.stnewhorizons.org/ai/events/STH_abronath_site.204.md) (`STH_abronath_site.204`) (difficulty 3, icon `GFX_archaeology_runes_F4`)
- Stage 5: event [Shattered Crust](https://www.stnewhorizons.org/ai/events/STH_abronath_site.205.md) (`STH_abronath_site.205`) (difficulty 4, icon `GFX_archaeology_runes_F5`) - leads to: [Social Butterfly](https://www.stnewhorizons.org/ai/events/STH_abronath_site.206.md) (`STH_abronath_site.206`), [Social Butterfly](https://www.stnewhorizons.org/ai/events/STH_abronath_site.207.md) (`STH_abronath_site.207`), [Social Butterfly](https://www.stnewhorizons.org/ai/events/STH_abronath_site.208.md) (`STH_abronath_site.208`)

## Weight (how likely the site is to spawn)

- Base priority: 1

## Visible (who can see the site)

- Default Site Visible Trigger: **yes**

## Allow (who may excavate)

- Ship class is **Science Ship**
- The leader exists

## On roll failed (what happens on a failed excavation roll)

- **The source:**
  - +1 Add Stage Clues
  - **Standard Archaeological Site On Roll Failed:**
    - RANDOM EVENTS: Sth All Random Events

---

[Archaeological sites index](https://www.stnewhorizons.org/ai/archaeology/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
