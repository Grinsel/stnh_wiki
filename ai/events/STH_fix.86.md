# STH_fix.86

- **Type:** Event
- **ID:** `STH_fix.86`
- **Listed in:** [Events > STH_fix](groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.86](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.86)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every War:**
  - **Where:**
    - **Any War Participant:**
      - Is the same as Target "cardassian union"
  - **Every War Participant:**
    - **The previous scope:**
      - Remove War Participant: Prev
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Set Subject Of:**
    - Who: None
  - Trigger event [STH_dominion_story.356](STH_dominion_story.356.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_story.357](STH_dominion_story.357.md)

## Triggers (2)

Events this event fires:

- [A free Cardassia](STH_dominion_story.356.md) (`STH_dominion_story.356`) - from the event's own effects (not a specific option)
- [Abandon Cardassia](STH_dominion_story.357.md) (`STH_dominion_story.357`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](STH_war.9971.md)
- depth 4: [`STH_klingon_houses.3051`](STH_klingon_houses.3051.md)
- depth 5: [`STH_war.9961`](STH_war.9961.md)
- depth 6: [`STH_dominion_story.355`](STH_dominion_story.355.md)
- depth 7: [`STH_dominion_story.3551`](STH_dominion_story.3551.md)
- depth 8: [A free Cardassia](STH_dominion_story.356.md) (`STH_dominion_story.356`)
- depth 9: [`STH_fix.86`](STH_fix.86.md) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
