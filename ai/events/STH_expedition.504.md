# STH_expedition.504

- **Type:** Event
- **ID:** `STH_expedition.504`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.504](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.504)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **35:**
    - Trigger event [STH_expedition.505](https://www.stnewhorizons.org/ai/events/STH_expedition.505.md) after 5 days
  - **40:**
    - Trigger event [STH_expedition.507](https://www.stnewhorizons.org/ai/events/STH_expedition.507.md) after 5 days
  - **25:**
    - Trigger event [STH_expedition.510](https://www.stnewhorizons.org/ai/events/STH_expedition.510.md) after 5 days

## Triggered By (1)

Events that fire this event:

- [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`) - via option 1 "Try to contact the alien homeworld."

## Triggers (3)

Events this event fires:

- [An alien ship is hailing us](https://www.stnewhorizons.org/ai/events/STH_expedition.505.md) (`STH_expedition.505`) - from the event's own effects (not a specific option)
- [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.507.md) (`STH_expedition.507`) - from the event's own effects (not a specific option)
- [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.510.md) (`STH_expedition.510`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [`STH_expedition.504`](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
