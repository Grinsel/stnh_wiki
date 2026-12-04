# The Chase

- **Type:** Archaeological site
- **ID:** `sth_chase_3_dig_site_category`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_chase_3_dig_site_category](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_chase_3_dig_site_category)

## Description

Combined astrometrics scans are pointing to a fragment of what was once an inhabited planetoid.

## Stats

- **Stages:** 5
- **Max instances:** 1 (how many of these sites can exist at once)
- **Picture:** `sth_GFX_evt_alien_planet`
- **File:** `STH_general_dig_sites.txt`

## Stages (5)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.21.md) (`sth_chase_dig_site.21`) (difficulty 1, icon `GFX_archaeology_runes_B1`)
- Stage 2: event [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.22.md) (`sth_chase_dig_site.22`) (difficulty 6, icon `GFX_archaeology_runes_B2`)
- Stage 3: event [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.23.md) (`sth_chase_dig_site.23`) (difficulty 8, icon `GFX_archaeology_runes_B3`)
- Stage 4: event [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.24.md) (`sth_chase_dig_site.24`) (difficulty 9, icon `GFX_archaeology_runes_B3`)
- Stage 5: event [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.25.md) (`sth_chase_dig_site.25`) (difficulty 2, icon `GFX_archaeology_runes_B3`) - leads to: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.26.md) (`sth_chase_dig_site.26`), [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.27.md) (`sth_chase_dig_site.27`), [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.28.md) (`sth_chase_dig_site.28`), [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.29.md) (`sth_chase_dig_site.29`)

## Weight (how likely the site is to spawn)

- Base priority: 0
- **+10 priority**

Full definition (the summary above omits the conditions of some entries):

- `base = 0`
- **Modifier:**
  - `add = 10`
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
