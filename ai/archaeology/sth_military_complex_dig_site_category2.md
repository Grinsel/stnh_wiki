# Ancient Drone Facility

- **Type:** Archaeological site
- **ID:** `sth_military_complex_dig_site_category2`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_military_complex_dig_site_category2](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_military_complex_dig_site_category2)

## Description

Autonomous drones appear to guard a large facility on the planet below, which appears completely uninhabited. We could investigate more thoroughly.

## Stats

- **Stages:** 3
- **Max instances:** 1 (how many of these sites can exist at once)
- **Picture:** `sth_GFX_evt_alien_planet`
- **File:** `STH_general_dig_sites.txt`

## Stages (3)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [Beachhead](https://www.stnewhorizons.org/ai/events/sth_military_complex_dig_site.1.md) (`sth_military_complex_dig_site.1`) (difficulty 6, icon `GFX_archaeology_runes_B1`)
- Stage 2: event [Into the Facility](https://www.stnewhorizons.org/ai/events/sth_military_complex_dig_site.2.md) (`sth_military_complex_dig_site.2`) (difficulty 7, icon `GFX_archaeology_runes_B2`)
- Stage 3: event [Confronting the Portal](https://www.stnewhorizons.org/ai/events/sth_military_complex_dig_site.3.md) (`sth_military_complex_dig_site.3`) (difficulty 8, icon `GFX_archaeology_runes_B3`)

## Weight (how likely the site is to spawn)

- Base priority: 0
- **+100 priority**

Full definition (the summary above omits the conditions of some entries):

- `base = 0`
- **Modifier:**
  - `add = 100`
  - Is M Class: **yes**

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
