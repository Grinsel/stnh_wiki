# First Landing Site

- **Type:** Archaeological site
- **ID:** `sth_site_landing_flag`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_site_landing_flag](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sth_site_landing_flag)

## Description

Scientists have discovered the potential site of our first landing on this world. A team has been sent to investigate and uncover the site of our ancestors greatest triumphs.

## Stats

- **Stages:** 2
- **Max instances:** not limited in the data
- **Picture:** `sth_GFX_evt_planet_landing`
- **File:** `STH_general_dig_sites.txt`

## Stages (2)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [One Small Step](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.601.md) (`STH_minor_anomaly.601`) (difficulty 1, icon `GFX_archaeology_runes_F1`)
- Stage 2: event [One Small Step](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.602.md) (`STH_minor_anomaly.602`) (difficulty 1, icon `GFX_archaeology_runes_F2`)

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
