# STH_undine_story.2007

- **Type:** Event
- **ID:** `STH_undine_story.2007`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2007](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2007)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_undine_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"undine_gomtuu_rampage"*
- **Target "undine gomtuu country":**
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Queue Actions:**
  - **Find Closest Planet:**
    - **Found Planet:**
      - Move To: THIS
  - **Effect:**
    - Id: STH Undine Story.2006.Effect.1
    - Set Fleet Bombardment Stance: Use Stone of Gol

## Triggered By (1)

Events that fire this event:

- [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2004.md) (`STH_undine_story.2004`) - via option 1 "Attack the Gomtuu."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2002.md) (`STH_undine_story.2002`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2002.md) (`STH_undine_story.2002`)
- depth 1: [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_undine_story.2003.md) (`STH_undine_story.2003`)
- depth 2: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2004.md) (`STH_undine_story.2004`)
- depth 3: [Gomtuu Departs](https://www.stnewhorizons.org/ai/events/STH_undine_story.2005.md) (`STH_undine_story.2005`)
- depth 3: [`STH_undine_story.2007`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2007.md) <- **this event**

## Flags set by this event

`undine_gomtuu_rampage`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
