# STH_expedition_1.6

- **Type:** Event
- **ID:** `STH_expedition_1.6`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.6](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_events_1.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **15:**
    - *Log: "STH_expedition - SOS Y2"*
    - Trigger event [STH_expedition_1.25](https://www.stnewhorizons.org/ai/events/STH_expedition_1.25.md)
  - **20:**
    - *Log: "STH_expedition - primative culture Y2"*
    - Trigger event [STH_expedition_1.15](https://www.stnewhorizons.org/ai/events/STH_expedition_1.15.md)
  - **20:**
    - *Log: "STH_expedition - recovery mission Y3"*
    - **Randomly choose one of:**
      - **50:**
        - Set country flag *"STH_expedition1_year_2"* (5 days)
      - **50:**
        - Set country flag *"STH_expedition1_year_3"* (5 days)
    - Trigger event [STH_expedition_1.24](https://www.stnewhorizons.org/ai/events/STH_expedition_1.24.md)
  - **15:**
    - *Log: "STH_expedition - planet survey Y2"*
    - Trigger event [STH_expedition_1.8](https://www.stnewhorizons.org/ai/events/STH_expedition_1.8.md)
  - **15:**
    - *Log: "STH_expedition - attack Y2"*
    - Trigger event [STH_expedition_1.21](https://www.stnewhorizons.org/ai/events/STH_expedition_1.21.md)
  - **15:**
    - **Modifier:**
      - `factor = 0`
      - Country flag *"fight_or_flight_event"* is set
    - *Log: "STH_expedition - fight or flight 1"*
    - Trigger event [STH_expedition.500](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md)

## Triggers (6)

Events this event fires:

- [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`) - from the event's own effects (not a specific option)
- [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.8.md) (`STH_expedition_1.8`) - from the event's own effects (not a specific option)
- [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.15.md) (`STH_expedition_1.15`) - from the event's own effects (not a specific option)
- [Three Year Mission 1: Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_1.21.md) (`STH_expedition_1.21`) - from the event's own effects (not a specific option)
- [Three Year Mission 1: A Mission from Home](https://www.stnewhorizons.org/ai/events/STH_expedition_1.24.md) (`STH_expedition_1.24`) - from the event's own effects (not a specific option)
- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.25.md) (`STH_expedition_1.25`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [`STH_expedition_1.6`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.6.md) <- **this event**

## Flags set by this event

`STH_expedition1_year_2`, `STH_expedition1_year_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
