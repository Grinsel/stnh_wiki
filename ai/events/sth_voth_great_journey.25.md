# sth_voth_great_journey.25

- **Type:** Event
- **ID:** `sth_voth_great_journey.25`
- **Listed in:** [Events > sth_voth_great_journey](https://www.stnewhorizons.org/ai/events/groups/sth-voth-great-journey.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.25](https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.25)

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
- Is Disabled: **yes**
- The owner exists
- **The owner:**
  - Is Voth Great Journey Country: **yes**
- The fleet exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The fleet:**
    - Is In Combat: **no**
- **Then do:**
  - *Log: "VOTH DEBUG: clearing disabled state from repaired Voth Great Journey arkship"*
  - +1000 Repair Amount
  - Set Disabled: **no**
  - Set Disable At Health: **no**
  - Remove ship flag *"disabled_by_default_empire_event"*
- **Otherwise:**
  - Trigger event [sth_voth_great_journey.25](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.25.md) after 30 days

## Triggered By (2)

Events that fire this event:

- [`sth_voth_great_journey.24`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.24.md) - via its own effects (not a specific option)
- [`sth_voth_great_journey.25`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.25.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`sth_voth_great_journey.25`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.25.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_voth_great_journey.24`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.24.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_voth_great_journey.24`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.24.md)
- depth 1: [`sth_voth_great_journey.25`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.25.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
