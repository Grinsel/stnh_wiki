# Mysterious Orb

- **Type:** Archaeological site
- **ID:** `sth_site_orb_of_emissary`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_site_orb_of_emissary](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_site_orb_of_emissary)

## Description

A mysterious vision compells us to visit a remote world in search of answers.

## Stats

- **Stages:** 5
- **Max instances:** not limited in the data
- **Picture:** `sth_GFX_evt_orb_of_emissary_1`
- **File:** `STH_general_dig_sites.txt`

## Stages (5)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [Hunt for the Orb](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.2.md) (`STH_site_bajoran_orbs.2`) (difficulty 1, icon `GFX_archaeology_runes_F1`)
- Stage 2: event [Hunt for the Orb](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.3.md) (`STH_site_bajoran_orbs.3`) (difficulty 1, icon `GFX_archaeology_runes_F2`)
- Stage 3: event [Hunt for the Orb](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.4.md) (`STH_site_bajoran_orbs.4`) (difficulty 2, icon `GFX_archaeology_runes_F3`)
- Stage 4: event [Hunt for the Orb](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.5.md) (`STH_site_bajoran_orbs.5`) (difficulty 2, icon `GFX_archaeology_runes_F4`)
- Stage 5: event [The Orb of the Emissary](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.6.md) (`STH_site_bajoran_orbs.6`) (difficulty 2, icon `GFX_archaeology_runes_F5`) - leads to: [The Orb of the Emissary](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.7.md) (`STH_site_bajoran_orbs.7`)

## Weight (how likely the site is to spawn)

- Base priority: 0

## Visible (who can see the site)

- Default Site Visible Trigger: **yes**

## Allow (who may excavate)

- The leader exists
- **The leader:**
  - Is Stnh Commander: OR Leader Class: Legendary Leader

## On roll failed (what happens on a failed excavation roll)

- **The source:**
  - **Standard Archaeological Site On Roll Failed:**
    - RANDOM EVENTS: Site Orb Of Emissary Random Events

---

[Archaeological sites index](https://www.stnewhorizons.org/ai/archaeology/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
