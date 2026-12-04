# Navigation Failure

- **Type:** Event
- **ID:** `STH_technology.3010`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3010](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3010)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Navigation Failure (text key `STH_technology.3010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_technology_events.txt`

## Description

Navigation sensors imply that the ship has been relocated to a different location than planned. Main engineering reports that the problem with the Navigation systems was caused by a unpredictably high spike of neutron particles while jumping.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - Remember this as target *"origin_system"*
- **Pick a random system:**
  - **Where:**
    - **Distance:**
      - Source: Event Target:Origin System
      - Use Bypasses: **no**
      - +2 Min Jumps
      - +8 Max Jumps
    - **Any one of:**
      - Has no owner
      - **All of:**
        - Has an owner
        - **The owner:**
          - **None of these:**
            - Has Closed Borders: Root.Owner
  - **Random System Planet:**
    - Remember this as target *"new_target_system"*
- **The fleet:**
  - **Set Location:**
    - **Target:** event_target:new_target_system
- *Log: "origin: \[origin_system.GetName\] target: \[new_target_system.GetName\]"*

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_technology.3010.a`

## Triggered By (1)

Events that fire this event:

- [`STH_technology.3001`](https://www.stnewhorizons.org/ai/events/STH_technology.3001.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_technology.3000`](https://www.stnewhorizons.org/ai/events/STH_technology.3000.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.3000`](https://www.stnewhorizons.org/ai/events/STH_technology.3000.md)
- depth 1: [`STH_technology.3001`](https://www.stnewhorizons.org/ai/events/STH_technology.3001.md)
- depth 2: [Navigation Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3010.md) (`STH_technology.3010`) <- **this event**
- depth 2: [Hull Damage](https://www.stnewhorizons.org/ai/events/STH_technology.3011.md) (`STH_technology.3011`)
- depth 2: [Drive Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3012.md) (`STH_technology.3012`)
- depth 2: [Systems Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3013.md) (`STH_technology.3013`)
- depth 2: [Thrusters Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3014.md) (`STH_technology.3014`)
- depth 2: [Ship Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3015.md) (`STH_technology.3015`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
