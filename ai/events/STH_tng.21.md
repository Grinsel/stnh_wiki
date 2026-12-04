# Federation-Romulan Neutral Zone Dismantled

- **Type:** Event
- **ID:** `STH_tng.21`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.21](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** Federation-Romulan Neutral Zone Dismantled (text key `STH_tng.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Description

The Neutral Zone separating the Romulans and Federation has been dismantled, following the agreed cut-off date in the establishing treaty.

Systems ceded to the Neutral Zone have been returned to their previous owners.

## Trigger Conditions

The event can only fire if:

- Country type is **Neutral Zone**
- Country flag *"tng_neutral_zone"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - **Root:**
      - Country flag *"neutralZoneFor:@Prev"* is set
  - Remember this as target *"countryA"*
- **Pick a random country:**
  - **Where:**
    - **Root:**
      - Country flag *"neutralZoneFor:@Prev"* is set
    - **Not all of these:**
      - Target "countryA" exists
      - Is the same as Target "countryA"
  - Remember this as target *"countryB"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `theFederation.165.a`

### Effects

- ***Behind the scenes:***
  - **Every System Within Border:**
    - **Where:**
      - Target "countryA" exists
      - Star flag *"neutralFrom:@event_target:countryA"* is set
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "countryA"
  - **Every System Within Border:**
    - **Where:**
      - Target "countryB" exists
      - Star flag *"neutralFrom:@event_target:countryB"* is set
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "countryB"
  - Destroy country: yes

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
