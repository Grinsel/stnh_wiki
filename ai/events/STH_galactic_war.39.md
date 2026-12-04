# STH_galactic_war.39

- **Type:** Event
- **ID:** `STH_galactic_war.39`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.39](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.39)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Demilitarized Zone**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - **The root scope:**
      - Country flag *"dmZoneFor:@Prev"* is set
  - Remember this as target *"countryA"*
- **Pick a random country:**
  - **Where:**
    - **The root scope:**
      - Country flag *"dmZoneFor:@Prev"* is set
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
      - Star flag *"dmzFrom:@event_target:countryA"* is set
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

- [`STH_galactic_war.38`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.38.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_galactic_war.38`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.38.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_war.38`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.38.md)
- depth 1: [`STH_galactic_war.39`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.39.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
