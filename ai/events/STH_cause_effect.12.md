# Caught in a time loop

- **Type:** Event
- **ID:** `STH_cause_effect.12`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.12](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.12)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** Caught in a time loop (text key `STH_cause_effect.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The captain calls all of the senior staff to the observation lounge early in the morning seeking a suggestion as to what was causing all of the unusual events that happened recently on the Ship, the sense of deja vu cannot be ignored. The Chief Engineer believes that the Ship has most likely been caught in a temporal causality loop, where they have been repeating events over and over again but they have no knowledge of how many times they have repeated events or how long they have been stuck in the loop or what action causes them to remain stuck. One of the crew points out that the strange occurrences have all featured the number 3 and suggests that if they were to hide a message in the computer a Level 3 diagnostic would reveal it.

## Description variant 2 of 3

The captain calls all of the senior staff to the observation lounge early in the morning, the staff agree there is more to the recent strange activity and mysterious sense of deja vu than meets the eye. The Chief Engineer suspects that the Ship could be caught in a temporal causality loop, but they would have no knowledge of how many times they have repeated events or how long they have been stuck in the loop or what action causes them to remain stuck. The Doctor who had been sitting quietly chimes in with the feeling that the number 3 has been cropping up a lot. To which the Chief Engineer jokingly responds that they could always run a level 3 diagnostic!

## Description variant 3 of 3

The captain calls all of the senior staff to the observation lounge early in the morning, the staff agree there is more to the recent strange activity and mysterious sense of deja vu than meets the eye. The Chief Engineer suspects that the Ship could be caught in a temporal causality loop, but they would have no knowledge of how many times they have repeated events or how long they have been stuck in the loop or what action causes them to remain stuck. The Doctor who had been sitting quietly chimes in with the feeling that the number 3 has been cropping up a lot. To which the Chief Engineer jokingly responds that they could always run a level 3 diagnostic!

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"STH_CnE_loop_3"* is set

## Options (2)

1. Run a Level 3 diagnostic.
2. It's all just a coincidence.

## Option 1 of 2: Run a Level 3 diagnostic.

Button text key: `STH_cause_effect.12.a`

### Shows if

The option is only shown if:

- **None of the following:**
  - **The owner:**
    - Country flag *"STH_CnE_loop_3"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.14](https://www.stnewhorizons.org/ai/events/STH_cause_effect.14.md)

### Triggers events

- [The law of three](https://www.stnewhorizons.org/ai/events/STH_cause_effect.14.md) (`STH_cause_effect.14`)

## Option 2 of 2: It's all just a coincidence.

Button text key: `STH_cause_effect.12.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.18](https://www.stnewhorizons.org/ai/events/STH_cause_effect.18.md)

### Triggers events

- [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.18.md) (`STH_cause_effect.18`)

## Triggered By (2)

Events that fire this event:

- [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.11.md) (`STH_cause_effect.11`) - via option 1 "The ship is destroyed in a massive explosion."
- [The Final Loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.13.md) (`STH_cause_effect.13`) - via option 1 "Order full reverse.", option 2 "Full reverse must work this time.", option 3 "Order the tractor beam.", option 4 "Surely it has to be the tractor beam."

## Triggers (2)

Events this event fires:

- [The law of three](https://www.stnewhorizons.org/ai/events/STH_cause_effect.14.md) (`STH_cause_effect.14`) - from option 1
- [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.18.md) (`STH_cause_effect.18`) - from option 2

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`)
- depth 1: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.5.md) (`STH_cause_effect.5`)
- depth 2: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.6.md) (`STH_cause_effect.6`)
- depth 3: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.7.md) (`STH_cause_effect.7`)
- depth 4: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.8.md) (`STH_cause_effect.8`)
- depth 5: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.9.md) (`STH_cause_effect.9`)
- depth 6: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.10.md) (`STH_cause_effect.10`)
- depth 7: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.11.md) (`STH_cause_effect.11`)
- depth 8: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.12.md) (`STH_cause_effect.12`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
