# STH_undine_story.2503

- **Type:** Event
- **ID:** `STH_undine_story.2503`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2503](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2503)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_undine_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Fleet flag *"undine_critters_1"* is set OR Fleet flag *"undine_critters_2"* is set OR Fleet flag *"undine_critters_3"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Clear Orders: **yes**
- **Auto Move To Planet:**
  - **Target:** event_target:undine_home_target
  - Clear Auto Move On Arrival: **no**

## Triggered By (1)

Events that fire this event:

- [Fluidic Parasites detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2501.md) (`STH_undine_story.2501`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_undine_story.2500`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2500.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_story.2500`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2500.md)
- depth 1: [Fluidic Parasites detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2501.md) (`STH_undine_story.2501`)
- depth 2: [`STH_undine_story.2503`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2503.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
