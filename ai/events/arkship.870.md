# arkship.870

- **Type:** Event
- **ID:** `arkship.870`
- **Listed in:** [Events > arkship](https://www.stnewhorizons.org/ai/events/groups/arkship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.870](https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.870)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `arkship` (faction: generic, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nomads_arkship_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is Nomadic: **yes**
- **Not:** Fleet flag *"supress_nomad_border_notification"* is set
- **The source's source -> Space Owner:**
  - **Not:** Is the same as The root scope -> The owner
  - Country type is **Fail text**
  - **None of these:**
    - Has Closed Borders: Root.Owner
    - Country flag *"arkship_open_borders"* is set
    - Is at war with The root scope -> The owner
- Days Passed: more than 1
- **Any one of:**
  - Is Cloaked: **no**
  - **All of:**
    - Is Cloaked: **yes**
    - **The source -> Starbase:**
      - Has Cloaking Detection: at least root.trigger:has_cloaking_strength

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source -> Space Owner:**
  - Set country flag *"arkship_open_borders"*
  - Trigger event [arkship.875](https://www.stnewhorizons.org/ai/events/arkship.875.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_crossing_border`

## Triggers (1)

Events this event fires:

- [Nomadic Empire Sighted](https://www.stnewhorizons.org/ai/events/arkship.875.md) (`arkship.875`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`arkship.870`](https://www.stnewhorizons.org/ai/events/arkship.870.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`arkship.870`](https://www.stnewhorizons.org/ai/events/arkship.870.md) <- **this event**
- depth 1: [Nomadic Empire Sighted](https://www.stnewhorizons.org/ai/events/arkship.875.md) (`arkship.875`)

## Flags set by this event

`arkship_open_borders`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
