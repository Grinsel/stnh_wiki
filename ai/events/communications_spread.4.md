# communications_spread.4

- **Type:** Event
- **ID:** `communications_spread.4`
- **Listed in:** [Events > communications_spread](groups/communications-spread.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=communications_spread&selectedEvent=communications_spread.4](https://www.stnewhorizons.org/events.html?namespace=communications_spread&selectedEvent=communications_spread.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `communications_spread` (faction: generic, category: misc, 3 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `communications_spread.txt`

## Trigger Conditions

The event can only fire if:

- The controller exists
- **The source:**
  - The owner exists
  - **The owner:**
    - Country type is **Primitive**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> The owner:**
  - Establish Communications: Root.Controller

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_building_observation_station`

## Triggered By (1)

Events that fire this event:

- [`fircon.30`](fircon.30.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`fircon.30`](fircon.30.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fircon.30`](fircon.30.md)
- depth 1: [`communications_spread.4`](communications_spread.4.md) <- **this event**
- depth 1: [`fircon.25`](fircon.25.md)
- depth 1: [`fircon.5`](fircon.5.md)
- depth 1: [`preftl.40`](preftl.40.md)

---

[Events index](index.md) | [All areas](../index.md)
