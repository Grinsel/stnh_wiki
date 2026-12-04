# Sword of Kahless

- **Type:** Archaeological site
- **ID:** `sword_of_kahless_5`
- **Listed in:** [Archaeological sites](https://www.stnewhorizons.org/ai/archaeology/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sword_of_kahless_5](https://www.stnewhorizons.org/exploration.html?tab=archaeology&select=sword_of_kahless_5)

## Description

Evidence suggests that the Hur'q hid a treasure trove of stolen artefacts here. Is the Sword among them?

## Stats

- **Stages:** 2
- **Max instances:** 1 (how many of these sites can exist at once)
- **Picture:** `sth_GFX_evt_theSwordOfKahless7`
- **File:** `STH_sword_of_kahless.txt`

## Stages (2)

Excavation chapters in order; each fires its event when the stage is completed. Direct follow-up events are listed after "leads to":

- Stage 1: event [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.51.md) (`STH_klingon_story.51`) (difficulty 1, icon `sth_GFX_archaeology_klingon`)
- Stage 2: event [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`) (difficulty 1, icon `sth_GFX_archaeology_klingon`) - leads to: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.60.md) (`STH_klingon_story.60`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.61.md) (`STH_klingon_story.61`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.62.md) (`STH_klingon_story.62`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.63.md) (`STH_klingon_story.63`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.64.md) (`STH_klingon_story.64`)

## Weight (how likely the site is to spawn)

- Base priority: 0

## Visible (who can see the site)

- Country flag *"sword_of_kahless_intro"* is set
- Default Site Visible Trigger: **yes**

## Allow (who may excavate)

- Ship class is **Science Ship**
- The leader exists
- The owner exists
- **The owner:**
  - Country flag *"sword_of_kahless_intro"* is set

## On roll failed (what happens on a failed excavation roll)

- **The source:**
  - **Standard Archaeological Site On Roll Failed:**
    - RANDOM EVENTS: Sth All Random Events

---

[Archaeological sites index](https://www.stnewhorizons.org/ai/archaeology/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
