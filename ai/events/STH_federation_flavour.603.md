# STH_federation_flavour.603

- **Type:** Event
- **ID:** `STH_federation_flavour.603`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.603](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.603)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_flavour_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **10:**
    - Trigger event [STH_federation_flavour.604](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.604.md)
  - **10:**
    - Trigger event [STH_federation_flavour.605](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.605.md)
  - **0:**
    - **Modifier:**
      - `add = 10`
      - **The owner:**
        - Has researched **Holodeck**
    - Trigger event [STH_federation_flavour.606](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.606.md)
  - **10:**
    - Trigger event [STH_federation_flavour.607](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.607.md)
  - **0:**
    - **Modifier:**
      - `add = 10`
      - **The owner:**
        - Has researched **Holodeck**
    - Trigger event [STH_federation_flavour.608](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.608.md)
  - **10:**
    - Trigger event [STH_federation_flavour.609](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.609.md)
  - **0:**
    - **Modifier:**
      - `add = 10`
      - **The owner:**
        - Has researched **Holographic Training Simulator**
    - Trigger event [STH_federation_flavour.610](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.610.md)
  - **0:**
    - **Modifier:**
      - `add = 10`
      - **The owner:**
        - **Not:** Country flag *"captain_day_country"* is set
    - Trigger event [STH_federation_flavour.620](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.620.md)
  - **0:**
    - **Modifier:**
      - `add = 10`
      - **The owner:**
        - Has researched **Holodeck**
    - Trigger event [STH_federation_flavour.630](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.630.md)

## Triggers (9)

Events this event fires:

- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.604.md) (`STH_federation_flavour.604`) - from the event's own effects (not a specific option)
- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.605.md) (`STH_federation_flavour.605`) - from the event's own effects (not a specific option)
- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.606.md) (`STH_federation_flavour.606`) - from the event's own effects (not a specific option)
- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.607.md) (`STH_federation_flavour.607`) - from the event's own effects (not a specific option)
- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.608.md) (`STH_federation_flavour.608`) - from the event's own effects (not a specific option)
- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.609.md) (`STH_federation_flavour.609`) - from the event's own effects (not a specific option)
- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.610.md) (`STH_federation_flavour.610`) - from the event's own effects (not a specific option)
- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.620.md) (`STH_federation_flavour.620`) - from the event's own effects (not a specific option)
- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.630.md) (`STH_federation_flavour.630`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md) <- **this event**
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.604.md) (`STH_federation_flavour.604`)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.605.md) (`STH_federation_flavour.605`)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.606.md) (`STH_federation_flavour.606`)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.607.md) (`STH_federation_flavour.607`)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.608.md) (`STH_federation_flavour.608`)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.609.md) (`STH_federation_flavour.609`)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.610.md) (`STH_federation_flavour.610`)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.620.md) (`STH_federation_flavour.620`)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.630.md) (`STH_federation_flavour.630`)
- depth 2: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.621.md) (`STH_federation_flavour.621`)
- depth 2: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.631.md) (`STH_federation_flavour.631`)
- depth 2: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.632.md) (`STH_federation_flavour.632`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
