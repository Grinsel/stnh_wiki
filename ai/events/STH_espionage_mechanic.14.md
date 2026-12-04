# Diplomatic Incident Avoided

- **Type:** Event
- **ID:** `STH_espionage_mechanic.14`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.14](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Diplomatic Incident Avoided (text key `STH_espionage_mechanic.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our intelligence agencies have successfully foiled an attempt by the \[From.GetName\] to disrupt our diplomatic efforts. While the attempt nearly succeeded, the agents involved left key evidence of their involvement in our computer network.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] has condemned the \[From.GetSpeciesAdj\] government for their interference.

**Condition** (this text is used if):

- Country flag *"espionageDetected"* is set

## Description variant 2 of 2

Our intelligence agencies have successfully foiled an attempt by the \[From.GetName\] to disrupt our diplomatic efforts. While the attempt nearly succeeded, the agents involved left key evidence of their involvement in our computer network.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] has condemned the \[From.GetSpeciesAdj\] government for their interference.

Unlocked: Counter-Espionage Policy.

**Condition** (this text is used if):

- **Not:** Country flag *"espionageDetected"* is set

## Options (1)

1. Excellent news.

## Option 1 of 1: Excellent news.

Button text key: `STH_espionage_mechanic.14.a`

### Effects

- Apply opinion modifier *"opinion_espionaged"* towards The source
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_espionage_mechanic.15](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.15.md)
  - Sth Register Espionage Detection: **yes**

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.15.md) (`STH_espionage_mechanic.15`)

## Triggered By (1)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md) (`STH_espionage_mechanic.4`) - via option 1 "Low-intensity operations.", option 2 "Medium-intensity operations.", option 3 "High-intensity operations."

## Triggers (1)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.15.md) (`STH_espionage_mechanic.15`) - from option 1

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.3.md) (`STH_espionage_mechanic.3`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.4.md) (`STH_espionage_mechanic.4`)
- depth 6: [Diplomatic Incident Avoided](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.14.md) (`STH_espionage_mechanic.14`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
