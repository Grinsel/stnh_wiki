# Underground Ruins

- **Type:** Archaeological site
- **ID:** `vaadwaur_ruins_1`
- **Listed in:** [Archaeological sites](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=vaadwaur_ruins_1](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=vaadwaur_ruins_1)

## Description

After scanning the ruins on and under the surface from orbit, a number of intact underground chambers have been identified. A full investigation may reveal the fate of the civilisation that once populated the planet.

## Stats

- **Stages:** 2
- **Max instances:** 1 (how many of these sites can exist at once)
- **Picture:** `sth_GFX_evt_vaadwaurCity`
- **File:** `STH_vaadwaur_ruins.txt`

## Stages (2)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [Ancient Ruins](../events/STH_vaadwaur_story.110.md) (`STH_vaadwaur_story.110`) (difficulty 2, icon `GFX_archaeology_runes_F1`)
- Stage 2: event [`STH_vaadwaur_story.120`](../events/STH_vaadwaur_story.120.md) (difficulty 3, icon `GFX_archaeology_runes_F2`) - leads to: [The Vaadwaur](../events/STH_vaadwaur_story.121.md) (`STH_vaadwaur_story.121`), [The Vaadwaur](../events/STH_vaadwaur_story.122.md) (`STH_vaadwaur_story.122`), [The Vaadwaur](../events/STH_vaadwaur_story.123.md) (`STH_vaadwaur_story.123`)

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

[Archaeological sites index](index.md) | [All areas](../index.md)
