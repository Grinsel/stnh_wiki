# STH_undine_story.84

- **Type:** Event
- **ID:** `STH_undine_story.84`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.84](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.84)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_undine_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"assimilation_cube_country"* is set
- FromFrom exists
- **FromFrom:**
  - Fleet flag *"borg_fluidic_fleet_1"* is set
- **FromFromFrom:**
  - **For any owned ship where:**
    - Ship class is **Military Ship**
  - **None of the following:**
    - **For any owned ship where:**
      - Ship class is **Starbase**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FromFrom:**
  - Trigger event [STH_undine_story.83](https://www.stnewhorizons.org/ai/events/STH_undine_story.83.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_space_battle_won`

## Triggers (1)

Events this event fires:

- [`STH_undine_story.83`](https://www.stnewhorizons.org/ai/events/STH_undine_story.83.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Strange readings detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.999.md) (`STH_undine_story.999`); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Strange readings detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.999.md) (`STH_undine_story.999`)
- depth 1: [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`)
- depth 2: [`STH_undine_story.80`](https://www.stnewhorizons.org/ai/events/STH_undine_story.80.md)
- depth 3: [New Assimilation Target](https://www.stnewhorizons.org/ai/events/STH_undine_story.81.md) (`STH_undine_story.81`)
- depth 4: [Invasion Fleet Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.82.md) (`STH_undine_story.82`)
- depth 4: [`STH_undine_story.83`](https://www.stnewhorizons.org/ai/events/STH_undine_story.83.md)
- depth 3: [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)
- depth 5: [`STH_undine_story.84`](https://www.stnewhorizons.org/ai/events/STH_undine_story.84.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
