# fircon.30

- **Type:** Event
- **ID:** `fircon.30`
- **Listed in:** [Events > fircon](groups/fircon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.30](https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.30)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `fircon` (faction: generic, category: misc, 18 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_events.txt`

## Trigger Conditions

The event can only fire if:

- Ship class is **Observation Post**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [fircon.5](fircon.5.md)
- Trigger event [communications_spread.4](communications_spread.4.md)
- Trigger event [preftl.40](preftl.40.md)
- Trigger event [fircon.25](fircon.25.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_gaining_station_control`

## Triggers (4)

Events this event fires:

- [`communications_spread.4`](communications_spread.4.md) - from the event's own effects (not a specific option)
- [`fircon.5`](fircon.5.md) - from the event's own effects (not a specific option)
- [`fircon.25`](fircon.25.md) - from the event's own effects (not a specific option)
- [`preftl.40`](preftl.40.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`fircon.30`](fircon.30.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fircon.30`](fircon.30.md) <- **this event**
- depth 1: [`communications_spread.4`](communications_spread.4.md)
- depth 1: [`fircon.25`](fircon.25.md)
- depth 1: [`fircon.5`](fircon.5.md)
- depth 1: [`preftl.40`](preftl.40.md)

---

[Events index](index.md) | [All areas](../index.md)
