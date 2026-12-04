# sth_q_events.7001

- **Type:** Event
- **ID:** `sth_q_events.7001`
- **Listed in:** [Events > sth_q_events](https://www.stnewhorizons.org/ai/events/groups/sth-q-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.7001](https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.7001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_q_events` (faction: q, category: misc, 42 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_q.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Show Qtips: **yes**
- Event chain *"tutorial_23_chain"* is active

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source:**
    - Country type is **Fail text**
- **Then do:**
  - Trigger event [sth_q_events.7001](https://www.stnewhorizons.org/ai/events/sth_q_events.7001.md)
- **Otherwise, if:**
  - **The source:**
    - Country type is **Unaffected Race** OR Country type is **Marauder Raiders**
- **Then do:**
  - Trigger event [sth_q_events.7002](https://www.stnewhorizons.org/ai/events/sth_q_events.7002.md)

## Triggered By (1)

Events that fire this event:

- [`sth_q_events.7001`](https://www.stnewhorizons.org/ai/events/sth_q_events.7001.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`sth_q_events.7001`](https://www.stnewhorizons.org/ai/events/sth_q_events.7001.md) - from the event's own effects (not a specific option)
- [Tutorial: Diplomacy](https://www.stnewhorizons.org/ai/events/sth_q_events.7002.md) (`sth_q_events.7002`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_q_events.7001`](https://www.stnewhorizons.org/ai/events/sth_q_events.7001.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_q_events.7001`](https://www.stnewhorizons.org/ai/events/sth_q_events.7001.md) <- **this event**
- depth 1: [Tutorial: Diplomacy](https://www.stnewhorizons.org/ai/events/sth_q_events.7002.md) (`sth_q_events.7002`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
