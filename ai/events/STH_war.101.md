# STH_war.101

- **Type:** Event
- **ID:** `STH_war.101`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.101](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.101)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Ship class is **Starbase**
- The star system exists
- **The star system:**
  - Star flag *"sth_war_target1"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_war.101 - triggered"*
- **The star system:**
  - Remember this as target *"conqueredSystem"*
  - Remove star flag *"sth_war_target1"*
- **The owner:**
  - Remove Point Of Interest: Sth War System 1
- **Randomly choose one of:**
  - **25:**
    - *Log: "sth_war.102 - rare resources"*
    - **The owner:**
      - Trigger event [STH_war.102](https://www.stnewhorizons.org/ai/events/STH_war.102.md)
  - **25:**
    - *Log: "sth_war.103 - resources"*
    - **The owner:**
      - Trigger event [STH_war.103](https://www.stnewhorizons.org/ai/events/STH_war.103.md)
  - **25:**
    - *Log: "sth_war.104 - resources"*
    - **The owner:**
      - Trigger event [STH_war.104](https://www.stnewhorizons.org/ai/events/STH_war.104.md)
  - **25:**
    - *Log: "sth_war.105 - resources"*
    - **The owner:**
      - Trigger event [STH_war.105](https://www.stnewhorizons.org/ai/events/STH_war.105.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_disabled`

## Triggers (4)

Events this event fires:

- [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.102.md) (`STH_war.102`) - from the event's own effects (not a specific option)
- [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.103.md) (`STH_war.103`) - from the event's own effects (not a specific option)
- [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.104.md) (`STH_war.104`) - from the event's own effects (not a specific option)
- [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.105.md) (`STH_war.105`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_war.101`](https://www.stnewhorizons.org/ai/events/STH_war.101.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_war.101`](https://www.stnewhorizons.org/ai/events/STH_war.101.md) <- **this event**
- depth 1: [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.102.md) (`STH_war.102`)
- depth 1: [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.103.md) (`STH_war.103`)
- depth 1: [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.104.md) (`STH_war.104`)
- depth 1: [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.105.md) (`STH_war.105`)
- depth 2: [System Successfully Invaded](https://www.stnewhorizons.org/ai/events/STH_war.106.md) (`STH_war.106`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
