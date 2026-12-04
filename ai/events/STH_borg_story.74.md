# STH_borg_story.74

- **Type:** Event
- **ID:** `STH_borg_story.74`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.74](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.74)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"sth_first_contact_ship"*
- **The fleet:**
  - Set fleet flag *"sth_first_contact_fleet"*
  - Set Event Locked: **yes**
- Remember this globally as target *"sth_first_contact_ship"*
- **The fleet:**
  - **The leader:**
    - Set leader flag *"sth_first_contact_leader"*
    - +200 Add Experience
    - Remember this globally as target *"sth_first_contact_leader"*
  - **The owner:**
    - Trigger event [STH_borg_story.75](https://www.stnewhorizons.org/ai/events/STH_borg_story.75.md)

## Triggers (1)

Events this event fires:

- [April fourth, two thousand sixty-three](https://www.stnewhorizons.org/ai/events/STH_borg_story.75.md) (`STH_borg_story.75`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 17.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`)
- depth 7: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`)
- depth 8: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md) (`STH_borg_story.89`)
- depth 9: [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.84.md) (`STH_borg_story.84`)
- depth 10: [The outer hull](https://www.stnewhorizons.org/ai/events/STH_borg_story.83.md) (`STH_borg_story.83`)
- depth 11: [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`)
- depth 12: [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.80.md) (`STH_borg_story.80`)
- depth 13: [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.79.md) (`STH_borg_story.79`)
- depth 14: [The voice of the collective](https://www.stnewhorizons.org/ai/events/STH_borg_story.78.md) (`STH_borg_story.78`)
- depth 15: [Bozeman, Montana](https://www.stnewhorizons.org/ai/events/STH_borg_story.76.md) (`STH_borg_story.76`)
- depth 16: [April fourth, two thousand sixty-three](https://www.stnewhorizons.org/ai/events/STH_borg_story.75.md) (`STH_borg_story.75`)
- depth 17: [`STH_borg_story.74`](https://www.stnewhorizons.org/ai/events/STH_borg_story.74.md) <- **this event**

## Flags set by this event

`sth_first_contact_fleet`, `sth_first_contact_leader`, `sth_first_contact_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
