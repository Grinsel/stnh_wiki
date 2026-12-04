# STH_expedition_2.31

- **Type:** Event
- **ID:** `STH_expedition_2.31`
- **Listed in:** [Events > STH_expedition_2](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.31](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_2` (faction: generic, category: misc, 27 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_events_2.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **15:**
    - *Log: "STH_expedition2 - SOS Y2"*
    - Trigger event [STH_expedition_2.50](https://www.stnewhorizons.org/ai/events/STH_expedition_2.50.md)
  - **20:**
    - *Log: "STH_expedition2 - primative culture Y2"*
    - Trigger event [STH_expedition_2.40](https://www.stnewhorizons.org/ai/events/STH_expedition_2.40.md)
  - **20:**
    - *Log: "STH_expedition2 - recovery mission Y3"*
    - Trigger event [STH_expedition_2.49](https://www.stnewhorizons.org/ai/events/STH_expedition_2.49.md)
  - **15:**
    - *Log: "STH_expedition2 - planet survey Y2"*
    - Trigger event [STH_expedition_2.33](https://www.stnewhorizons.org/ai/events/STH_expedition_2.33.md)
  - **15:**
    - *Log: "STH_expedition2 - attack Y2"*
    - Trigger event [STH_expedition_2.46](https://www.stnewhorizons.org/ai/events/STH_expedition_2.46.md)
  - **15:**
    - **Modifier:**
      - `factor = 0`
      - Country flag *"fight_or_flight_event"* is set
    - *Log: "STH_expedition - fight or flight 2"*
    - Trigger event [STH_expedition.501](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md)

## Triggers (6)

Events this event fires:

- [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`) - from the event's own effects (not a specific option)
- [Three Year Mission 2: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_2.33.md) (`STH_expedition_2.33`) - from the event's own effects (not a specific option)
- [Three Year Mission 2: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_2.40.md) (`STH_expedition_2.40`) - from the event's own effects (not a specific option)
- [Three Year Mission 2: Ship Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_2.46.md) (`STH_expedition_2.46`) - from the event's own effects (not a specific option)
- [Three Year Mission 2: Mission from Lead Scientists](https://www.stnewhorizons.org/ai/events/STH_expedition_2.49.md) (`STH_expedition_2.49`) - from the event's own effects (not a specific option)
- [Three Year Mission 2: Rescue mission](https://www.stnewhorizons.org/ai/events/STH_expedition_2.50.md) (`STH_expedition_2.50`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`)
- depth 4: [`STH_expedition_2.31`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.31.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
