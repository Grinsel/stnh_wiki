# Incoming Transmission

- **Type:** Event
- **ID:** `STH_undine_mechanics.3`
- **Listed in:** [Events > STH_undine_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-undine-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.3](https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_mechanics` (faction: species_8472, category: misc, 14 events)
- **Title:** Incoming Transmission (text key `STH_undine_mechanics.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `undine_room` ([image](https://www.stnewhorizons.org/pictures/undine_room.webp))
- **Source file:** `STH_undine_mechanics_events.txt`

## Description

We will defend our realm and cleanse yours in the process.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Remember this as target *"undineLeader"*
  - **Otherwise:**
    - Remember this as target *"undineLeader"*
- Sth Undine Unlock Cell Countermeasure Research Effect: **yes**
- **If the following is true:**
  - Is player-controlled
  - **Not:** Country flag *"sth_undine_countermeasure_intro_seen"* is set
- **Then do:**
  - Trigger event [STH_undine_mechanics.7000](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.7000.md) after 15 days

## Options (1)

1. We will not surrender!

## Option 1 of 1: We will not surrender!

Button text key: `STH_undine_mechanics.3.a`

### Effects

- **Response text:** The weak will perish.

## Triggered By (1)

Events that fire this event:

- [`STH_undine_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.1.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Aggressive Cells Detected](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.7000.md) (`STH_undine_mechanics.7000`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_undine_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.1.md)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.3.md) (`STH_undine_mechanics.3`) <- **this event**
- depth 2: [Aggressive Cells Detected](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.7000.md) (`STH_undine_mechanics.7000`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
