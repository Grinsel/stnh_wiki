# STH_admonition.100

- **Type:** Event
- **ID:** `STH_admonition.100`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.100](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_admonition_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- **Not:** Global flag *"admonition_children_of_mars_started"* is set
- Are Crisis Allowed: **yes**
- Are Story Events Allowed: **yes**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 230
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 80

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any one of:**
    - **All of:**
      - Is Tng Era: **no**
      - Years passed: more than 230
    - **All of:**
      - Is Tng Era: **yes**
      - Years passed: more than 80
  - Global flag *"borg_artifact_built"* is set
  - **None of these:**
    - Global flag *"admonition_children_of_mars_started"* is set
    - Global flag *"admonition_children_of_mars_complete"* is set
    - Global flag *"admonition_children_of_mars_failed"* is set
- **Then do:**
  - Trigger event [STH_admonition.101](https://www.stnewhorizons.org/ai/events/STH_admonition.101.md) after 360 days (random delay up to 100 days)
  - *Log: "STH_admonition.101 - fired"*
- **Otherwise:**
  - Trigger event [STH_admonition.100](https://www.stnewhorizons.org/ai/events/STH_admonition.100.md) after 360 days
  - *Log: "STH_admonition.100 - waiting 360 days"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [`STH_admonition.100`](https://www.stnewhorizons.org/ai/events/STH_admonition.100.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_admonition.100`](https://www.stnewhorizons.org/ai/events/STH_admonition.100.md) - from the event's own effects (not a specific option)
- [Strange readings from the Romulan Star](https://www.stnewhorizons.org/ai/events/STH_admonition.101.md) (`STH_admonition.101`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_admonition.100`](https://www.stnewhorizons.org/ai/events/STH_admonition.100.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_admonition.100`](https://www.stnewhorizons.org/ai/events/STH_admonition.100.md) <- **this event**
- depth 1: [Strange readings from the Romulan Star](https://www.stnewhorizons.org/ai/events/STH_admonition.101.md) (`STH_admonition.101`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
