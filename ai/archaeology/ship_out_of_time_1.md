# Ship out of Time

- **Type:** Archaeological site
- **ID:** `ship_out_of_time_1`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=ship_out_of_time_1](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=ship_out_of_time_1)

## Description

The chroniton pulses observed from orbit have been localised to a single source, several kilometres below the surface of \[From.Planet.GetName\]. After several days of analysis, scientists from the \[Root.GetName\] have been able to partially scan through the distortion bubble around the source of the chronitons and have detected what appears to be a \[Root.Owner.GetName\] vessel surrounded by rock.

## Stats

- **Stages:** 4
- **Max instances:** 1 (how many of these sites can exist at once)
- **Picture:** `sth_GFX_evt_undergroundTunnels`
- **File:** `STH_ship_out_of_time.txt`

## Stages (4)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [Buried Starship](https://www.stnewhorizons.org/ai/events/STH_archaeology_events.100.md) (`STH_archaeology_events.100`) (difficulty 1, icon `GFX_archaeology_runes_F1`)
- Stage 2: event [Buried Starship](https://www.stnewhorizons.org/ai/events/STH_archaeology_events.110.md) (`STH_archaeology_events.110`) (difficulty 2, icon `GFX_archaeology_runes_F2`)
- Stage 3: event [Buried Starship](https://www.stnewhorizons.org/ai/events/STH_archaeology_events.120.md) (`STH_archaeology_events.120`) (difficulty 2, icon `GFX_archaeology_runes_F3`)
- Stage 4: event [Buried Starship](https://www.stnewhorizons.org/ai/events/STH_archaeology_events.130.md) (`STH_archaeology_events.130`) (difficulty 3, icon `GFX_archaeology_runes_F4`)

## Weight (how likely the site is to spawn)

- Base priority: 0

## Visible (who can see the site)

- Default Site Visible Trigger: **yes**

## Allow (who may excavate)

- Ship class is **Science Ship**
- The leader exists

## On roll failed (what happens on a failed excavation roll)

- **The source:**
  - **Standard Archaeological Site On Roll Failed:**
    - RANDOM EVENTS: Sth All Random Events

---

[Archaeological sites index](https://www.stnewhorizons.org/ai/archaeology/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
