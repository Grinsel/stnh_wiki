# STH_fridayschild.1

- **Type:** Event
- **ID:** `STH_fridayschild.1`
- **Listed in:** [Events > STH_fridayschild](https://www.stnewhorizons.org/ai/events/groups/sth-fridayschild.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.1](https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fridayschild` (faction: generic, category: anomaly, 9 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_anomaly_FridaysChild.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Has Tng Era Scenario: **no**
- Years passed: at least 101
- **Any System:**
  - **Any System Planet:**
    - Has Carrier Flag: Planet Capella
  - Is owned by The root scope -> The owner
- **Any Galaxy Planet:**
  - Has Observation Outpost: **yes**
  - Has Carrier Flag: Planet Capella
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
- **Not:** Global flag *"fridays_child_started"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_fridayschild.2](https://www.stnewhorizons.org/ai/events/STH_fridayschild.2.md) after 30 days (random delay up to 7 days)
- Set country flag *"fridays_child_started"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (1)

Events this event fires:

- [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.2.md) (`STH_fridayschild.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md) <- **this event**
- depth 1: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.2.md) (`STH_fridayschild.2`)
- depth 2: [Friday's Child Secured the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.10.md) (`STH_fridayschild.10`)
- depth 2: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.3.md) (`STH_fridayschild.3`)
- depth 2: [Friday's Child The Coup](https://www.stnewhorizons.org/ai/events/STH_fridayschild.4.md) (`STH_fridayschild.4`)
- depth 2: [Friday's Child Lost the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.9.md) (`STH_fridayschild.9`)
- depth 3: [`STH_fridayschild.5`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.5.md)
- depth 4: [Saved the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.6.md) (`STH_fridayschild.6`)
- depth 4: [Failed to save the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.7.md) (`STH_fridayschild.7`)
- depth 5: [Young Capellan Hero](https://www.stnewhorizons.org/ai/events/STH_hero_leader.35.md) (`STH_hero_leader.35`)
- depth 6: [Capellan graduates with honours](https://www.stnewhorizons.org/ai/events/STH_hero_leader.36.md) (`STH_hero_leader.36`)

## Flags set by this event

`fridays_child_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
