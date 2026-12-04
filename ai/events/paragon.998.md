# paragon.998

- **Type:** Event
- **ID:** `paragon.998`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.998](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.998)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `paragon_events.txt`

## Trigger Conditions

The event can only fire if:

- Requires Paragon DLC
- Country type is **Fail text**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [paragon.999](https://www.stnewhorizons.org/ai/events/paragon.999.md) after 1 days (random delay up to 1800 days)

## Triggers (1)

Events this event fires:

- [`paragon.999`](https://www.stnewhorizons.org/ai/events/paragon.999.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`paragon.998`](https://www.stnewhorizons.org/ai/events/paragon.998.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`paragon.998`](https://www.stnewhorizons.org/ai/events/paragon.998.md) <- **this event**
- depth 1: [`paragon.999`](https://www.stnewhorizons.org/ai/events/paragon.999.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
