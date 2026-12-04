# \[Root.GetName\] - \[From.GetName\] DMZ Dismantled

- **Type:** Event
- **ID:** `STH_galactic_war.36`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.36](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.36)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** \[Root.GetName\] - \[From.GetName\] DMZ Dismantled (text key `STH_galactic_war.36.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

The DMZ separating the \[Root.GetName\] and the \[From.GetName\] has been dismantled, following the agreed cut-off date in the establishing treaty.

Systems ceded to the Zone have been returned to their previous owners.

## Trigger Conditions

The event can only fire if:

- Country type is **Demilitarized Zone**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - **Root:**
      - Country flag *"dmZoneFor:@Prev"* is set
  - Remember this as target *"countryA"*
- **Pick a random country:**
  - **Where:**
    - **Root:**
      - Country flag *"dmZoneFor:@Prev"* is set
    - **Not all of these:**
      - Target "countryA" exists
      - Is the same as Target "countryA"
  - Remember this as target *"countryB"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_galactic_war.36.a`

### Effects

- ***Behind the scenes:***
  - **Every System Within Border:**
    - **Where:**
      - Target "countryA" exists
      - Star flag *"dmzFrom:@event_target:countryA"* is set
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "countryA"
  - **Every System Within Border:**
    - **Where:**
      - Target "countryB" exists
      - Star flag *"dmzFrom:@event_target:countryB"* is set
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "countryB"
  - Destroy country: yes

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
