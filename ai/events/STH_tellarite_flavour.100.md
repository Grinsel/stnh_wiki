# STH_tellarite_flavour.100

- **Type:** Event
- **ID:** `STH_tellarite_flavour.100`
- **Listed in:** [Events > STH_tellarite_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_flavour&selectedEvent=STH_tellarite_flavour.100](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_flavour&selectedEvent=STH_tellarite_flavour.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tellarite_flavour` (faction: generic, category: misc, 7 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_tellarite_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"STH_tellarite_flavour.101.complete"* is set
- Years passed: at least 50
- Species class is **Humanoid**
- **For any subject where:**
  - Is Ufp Member World: **yes**
  - Species class is **Humanoid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Species class is **Humanoid**
    - **For any subject where:**
      - Is Ufp Member World: **yes**
      - Species class is **Humanoid**
  - Trigger event [STH_tellarite_flavour.101](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.101.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Remembering The Voice Wars](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.101.md) (`STH_tellarite_flavour.101`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_tellarite_flavour.100`](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.100.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tellarite_flavour.100`](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.100.md) <- **this event**
- depth 1: [Remembering The Voice Wars](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.101.md) (`STH_tellarite_flavour.101`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
