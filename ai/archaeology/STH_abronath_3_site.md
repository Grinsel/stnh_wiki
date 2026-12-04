# Broken Spire

- **Type:** Archaeological site
- **ID:** `STH_abronath_3_site`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=STH_abronath_3_site](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=STH_abronath_3_site)

## Description

A large artificial spire that has toppled to the ground lies upon the surface.

## Stats

- **Stages:** 5
- **Max instances:** 1 (how many of these sites can exist at once)
- **Picture:** `sth_GFX_evt_undergroundTunnels`
- **File:** `STH_abronath.txt`

## Stages (5)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [Broken Spire](https://www.stnewhorizons.org/ai/events/STH_abronath_site.301.md) (`STH_abronath_site.301`) (difficulty 2, icon `GFX_archaeology_runes_F1`)
- Stage 2: event [Broken Spire](https://www.stnewhorizons.org/ai/events/STH_abronath_site.302.md) (`STH_abronath_site.302`) (difficulty 3, icon `GFX_archaeology_runes_F2`)
- Stage 3: event [Broken Spire](https://www.stnewhorizons.org/ai/events/STH_abronath_site.303.md) (`STH_abronath_site.303`) (difficulty 3, icon `GFX_archaeology_runes_F3`)
- Stage 4: event [Broken Spire](https://www.stnewhorizons.org/ai/events/STH_abronath_site.304.md) (`STH_abronath_site.304`) (difficulty 3, icon `GFX_archaeology_runes_F4`)
- Stage 5: event [Broken Spire](https://www.stnewhorizons.org/ai/events/STH_abronath_site.305.md) (`STH_abronath_site.305`) (difficulty 4, icon `GFX_archaeology_runes_F5`) - leads to: [Re-engineering the Engineering](https://www.stnewhorizons.org/ai/events/STH_abronath_site.306.md) (`STH_abronath_site.306`), [Re-engineering the Engineering](https://www.stnewhorizons.org/ai/events/STH_abronath_site.307.md) (`STH_abronath_site.307`), [Re-engineering the Engineering](https://www.stnewhorizons.org/ai/events/STH_abronath_site.308.md) (`STH_abronath_site.308`)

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
