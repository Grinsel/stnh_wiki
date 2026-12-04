# nhTest.6075

- **Type:** Event
- **ID:** `nhTest.6075`
- **Listed in:** [Events > nhTest](https://www.stnewhorizons.org/ai/events/groups/nhtest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6075](https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6075)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nhTest` (faction: generic, category: misc, 28 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_test_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"STNH_basic_country_logging_10_year_pulse"* is set OR Global flag *"STNH_advanced_country_logging_10_year_pulse"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - Trigger event [nhTest.6061](https://www.stnewhorizons.org/ai/events/nhTest.6061.md)
  - Trigger event [nhTest.6062](https://www.stnewhorizons.org/ai/events/nhTest.6062.md)
  - Trigger event [nhTest.6063](https://www.stnewhorizons.org/ai/events/nhTest.6063.md)
  - Trigger event [nhTest.6064](https://www.stnewhorizons.org/ai/events/nhTest.6064.md)
  - Trigger event [nhTest.6065](https://www.stnewhorizons.org/ai/events/nhTest.6065.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (5)

Events this event fires:

- [`nhTest.6061`](https://www.stnewhorizons.org/ai/events/nhTest.6061.md) - from the event's own effects (not a specific option)
- [`nhTest.6062`](https://www.stnewhorizons.org/ai/events/nhTest.6062.md) - from the event's own effects (not a specific option)
- [`nhTest.6063`](https://www.stnewhorizons.org/ai/events/nhTest.6063.md) - from the event's own effects (not a specific option)
- [`nhTest.6064`](https://www.stnewhorizons.org/ai/events/nhTest.6064.md) - from the event's own effects (not a specific option)
- [`nhTest.6065`](https://www.stnewhorizons.org/ai/events/nhTest.6065.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`nhTest.6075`](https://www.stnewhorizons.org/ai/events/nhTest.6075.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`nhTest.6075`](https://www.stnewhorizons.org/ai/events/nhTest.6075.md) <- **this event**
- depth 1: [`nhTest.6061`](https://www.stnewhorizons.org/ai/events/nhTest.6061.md)
- depth 1: [`nhTest.6062`](https://www.stnewhorizons.org/ai/events/nhTest.6062.md)
- depth 1: [`nhTest.6063`](https://www.stnewhorizons.org/ai/events/nhTest.6063.md)
- depth 1: [`nhTest.6064`](https://www.stnewhorizons.org/ai/events/nhTest.6064.md)
- depth 1: [`nhTest.6065`](https://www.stnewhorizons.org/ai/events/nhTest.6065.md)
- depth 2: [`nhTest.6080`](https://www.stnewhorizons.org/ai/events/nhTest.6080.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
