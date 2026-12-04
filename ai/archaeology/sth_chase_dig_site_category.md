# The Chase

- **Type:** Archaeological site
- **ID:** `sth_chase_dig_site_category`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_chase_dig_site_category](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_chase_dig_site_category)

## Description

A dying archaeologist left behind random number blocks, which are theorised to be compatible DNA strands from across the galaxy. Another strand may be located here.

## Stats

- **Stages:** 5
- **Max instances:** 1 (how many of these sites can exist at once)
- **Picture:** `sth_GFX_evt_alien_planet`
- **File:** `STH_general_dig_sites.txt`

## Stages (5)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.1.md) (`sth_chase_dig_site.1`) (difficulty 1, icon `GFX_archaeology_runes_B1`)
- Stage 2: event [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.2.md) (`sth_chase_dig_site.2`) (difficulty 4, icon `GFX_archaeology_runes_B2`)
- Stage 3: event [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.3.md) (`sth_chase_dig_site.3`) (difficulty 6, icon `GFX_archaeology_runes_B3`)
- Stage 4: event [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.4.md) (`sth_chase_dig_site.4`) (difficulty 5, icon `GFX_archaeology_runes_B3`)
- Stage 5: event [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.5.md) (`sth_chase_dig_site.5`) (difficulty 5, icon `GFX_archaeology_runes_B3`) - leads to: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.6.md) (`sth_chase_dig_site.6`)

## Weight (how likely the site is to spawn)

- Base priority: 0
- **+100 priority**

Full definition (the summary above omits the conditions of some entries):

- `base = 0`
- **Modifier:**
  - `add = 100`
  - Is Star: **no**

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
