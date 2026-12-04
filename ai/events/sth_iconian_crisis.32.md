# Concerning Activity at Iconian Sites

- **Type:** Event
- **ID:** `sth_iconian_crisis.32`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.32](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** Concerning Activity at Iconian Sites (text key `sth_iconian_crisis.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconianGateway` ([image](https://www.stnewhorizons.org/pictures/iconianGateway.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

Across the galaxy, reports are coming in that the strange readings have returned at sites of former Iconian Empire facilities. Scientist reports that technology once dormant and thought destroyed has suddenly come back to life and the mysterious Iconian Gateways appear to be coming back to life.

It feels like something or someone is coming...

## Trigger Conditions

The event can only fire if:

- Global flag *"iconian_investigation_wave_3"* is set OR Global flag *"iconian_investigation_next_stage"* is set

## Options (1)

1. We should prepare.

## Option 1 of 1: We should prepare.

Button text key: `sth_iconian_crisis.32.a`

### Effects

- ***Behind the scenes:***
  - **Every Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Sth Iconian Planet Selected
      - **None of these:**
        - **The owner:**
          - Is Undine Empire: **yes**
        - **The owner:**
          - Country type is **Ufp Member World**
        - **All of:**
          - **The owner:**
            - **Not:** Country flag *"united_federation_of_planets"* is set
          - **The star system:**
            - starbase exists
            - **Starbase:**
              - **The owner:**
                - Country flag *"united_federation_of_planets"* is set
    - **Archaeological Site:**
      - Destroy Archaeological Site: This
    - **Carrier Event:**
      - Id: Sth Iconian Crisis.33
      - `days = 35`
      - +10

## Triggered By (1)

Events that fire this event:

- [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.14.md) (`sth_iconian_crisis.14`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.14.md) (`sth_iconian_crisis.14`)
- depth 1: [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md)
- depth 2: [Concerning Activity at Iconian Sites](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.32.md) (`sth_iconian_crisis.32`) <- **this event**
- depth 2: [Signal vanishes without a trace](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.18.md) (`sth_iconian_crisis.18`)
- depth 2: [An Iconian Site!](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.21.md) (`sth_iconian_crisis.21`)
- depth 2: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.26.md) (`sth_iconian_crisis.26`)
- depth 2: [`sth_iconian_crisis.27`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.27.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
