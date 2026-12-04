# STH_expedition_3.61

- **Type:** Event
- **ID:** `STH_expedition_3.61`
- **Listed in:** [Events > STH_expedition_3](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-3.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.61](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.61)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_3` (faction: generic, category: misc, 27 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_events_3.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **20:**
    - *Log: "STH_expedition3 - SOS Y2"*
    - Trigger event [STH_expedition_3.81](https://www.stnewhorizons.org/ai/events/STH_expedition_3.81.md)
  - **20:**
    - *Log: "STH_expedition3 - primative culture Y2"*
    - Trigger event [STH_expedition_3.71](https://www.stnewhorizons.org/ai/events/STH_expedition_3.71.md)
  - **15:**
    - *Log: "STH_expedition3 - recovery mission Y3"*
    - **Randomly choose one of:**
      - **50:**
        - Set country flag *"STH_expedition3_year_2"* (5 days)
      - **50:**
        - Set country flag *"STH_expedition3_year_3"* (5 days)
    - Trigger event [STH_expedition_3.80](https://www.stnewhorizons.org/ai/events/STH_expedition_3.80.md)
  - **20:**
    - *Log: "STH_expedition3 - planet survey Y2"*
    - Trigger event [STH_expedition_3.63](https://www.stnewhorizons.org/ai/events/STH_expedition_3.63.md)
  - **10:**
    - *Log: "STH_expedition3 - attack Y2"*
    - Trigger event [STH_expedition_3.77](https://www.stnewhorizons.org/ai/events/STH_expedition_3.77.md)
  - **15:**
    - **Modifier:**
      - `factor = 0`
      - Country flag *"fight_or_flight_event"* is set
    - *Log: "STH_expedition - fight or flight 3"*
    - Trigger event [STH_expedition.502](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md)

## Triggers (6)

Events this event fires:

- [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`) - from the event's own effects (not a specific option)
- [Three Year Mission 3: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_3.63.md) (`STH_expedition_3.63`) - from the event's own effects (not a specific option)
- [Three Year Mission 3: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.71.md) (`STH_expedition_3.71`) - from the event's own effects (not a specific option)
- [Three Year Mission 3: Ship Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_3.77.md) (`STH_expedition_3.77`) - from the event's own effects (not a specific option)
- [Three Year Mission 3: Mission from Our Lead Scientists](https://www.stnewhorizons.org/ai/events/STH_expedition_3.80.md) (`STH_expedition_3.80`) - from the event's own effects (not a specific option)
- [Three Year Mission 3: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_3.81.md) (`STH_expedition_3.81`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`)
- depth 4: [`STH_expedition_3.61`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.61.md) <- **this event**

## Flags set by this event

`STH_expedition3_year_2`, `STH_expedition3_year_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
