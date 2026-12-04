# STH_tng.20

- **Type:** Event
- **ID:** `STH_tng.20`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.20](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Neutral Zone**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - **The root scope:**
      - Country flag *"tngNeutralZoneFor:@Prev"* is set
  - Remember this as target *"countryA"*
- **Pick a random country:**
  - **Where:**
    - **The root scope:**
      - Country flag *"tngNeutralZoneFor:@Prev"* is set
    - **Not all of these:**
      - Target "countryA" exists
      - Is the same as Target "countryA"
  - Remember this as target *"countryB"*
- **If the following is true:**
  - Target "countryA" exists
  - **Not:** Target "countryB" exists
- **Then do:**
  - **Every System Within Border:**
    - **Where:**
      - Star flag *"tngNzFrom:@event_target:countryA"* is set
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "countryA"
  - Destroy country: yes
- **If the following is true:**
  - **Not:** Target "countryA" exists
  - **Not:** Target "countryB" exists
- **Then do:**
  - Destroy country: yes

## Triggered By (1)

Events that fire this event:

- [`STH_tng.19`](https://www.stnewhorizons.org/ai/events/STH_tng.19.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_tng.19`](https://www.stnewhorizons.org/ai/events/STH_tng.19.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tng.19`](https://www.stnewhorizons.org/ai/events/STH_tng.19.md)
- depth 1: [`STH_tng.20`](https://www.stnewhorizons.org/ai/events/STH_tng.20.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
