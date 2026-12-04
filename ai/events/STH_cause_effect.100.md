# STH_cause_effect.100

- **Type:** Event
- **ID:** `STH_cause_effect.100`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.100](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_anomaly_causeEffect.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 214
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 64
- Country flag *"cause_effect_part_2"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.1](https://www.stnewhorizons.org/ai/events/STH_cause_effect.1.md) after 30 days (random delay up to 10 days)

## Triggers (1)

Events this event fires:

- [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.1.md) (`STH_cause_effect.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_cause_effect.100`](https://www.stnewhorizons.org/ai/events/STH_cause_effect.100.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_cause_effect.100`](https://www.stnewhorizons.org/ai/events/STH_cause_effect.100.md) <- **this event**
- depth 1: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.1.md) (`STH_cause_effect.1`)
- depth 2: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.2.md) (`STH_cause_effect.2`)
- depth 2: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.3.md) (`STH_cause_effect.3`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
