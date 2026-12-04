# STH_malon_flavour.9

- **Type:** Event
- **ID:** `STH_malon_flavour.9`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.9](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_malon_flavour_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"malon_sanctity"* is set
  - Trigger event [STH_malon_flavour.13](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.13.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"wasted_dump_target"* is set
  - Trigger event [STH_malon_flavour.14](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.14.md) after 2 days

## Triggers (2)

Events this event fires:

- [Fleet caught dumping waste.](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.13.md) (`STH_malon_flavour.13`) - from the event's own effects (not a specific option)
- [Malon ship caught leaving flytipping](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.14.md) (`STH_malon_flavour.14`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_malon_flavour.9`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.9.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_malon_flavour.9`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.9.md) <- **this event**
- depth 1: [Fleet caught dumping waste.](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.13.md) (`STH_malon_flavour.13`)
- depth 1: [Malon ship caught leaving flytipping](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.14.md) (`STH_malon_flavour.14`)
- depth 2: [Foreign response to our actions](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.15.md) (`STH_malon_flavour.15`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
