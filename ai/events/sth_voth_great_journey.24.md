# sth_voth_great_journey.24

- **Type:** Event
- **ID:** `sth_voth_great_journey.24`
- **Listed in:** [Events > sth_voth_great_journey](https://www.stnewhorizons.org/ai/events/groups/sth-voth-great-journey.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.24](https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.24)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `sth_voth_great_journey` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_voth_nomad_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Arkship Ship: **yes**
- The owner exists
- **The owner:**
  - Is Voth Great Journey Country: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [sth_voth_great_journey.25](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.25.md) after 30 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_disabled`

## Triggers (1)

Events this event fires:

- [`sth_voth_great_journey.25`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.25.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_voth_great_journey.24`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.24.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_voth_great_journey.24`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.24.md) <- **this event**
- depth 1: [`sth_voth_great_journey.25`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.25.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
