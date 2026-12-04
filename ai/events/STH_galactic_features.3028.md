# Failed to Reach Soran in Time

- **Type:** Event
- **ID:** `STH_galactic_features.3028`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3028](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3028)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Failed to Reach Soran in Time (text key `STH_galactic_features.3028.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nexus_awaits` ([image](https://www.stnewhorizons.org/pictures/nexus_awaits.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

As the star that \[generations_crash_1.GetName\] explodes, the shockwave pushes the energy ribbon known as the Nexus towards the planet, where Doctor Soran weights with arms outstretched, oblivious to the loss of life to those within the system.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Generations Crash 1
  - Remove All Buildings: **yes**
  - **Every Owned Pop Group:**
    - Kill Single Pop: **yes**
  - Change Pc: Broken Planet
  - **The star system:**
    - **Every System Planet:**
      - **If the following is true:**
        - Is Star: **yes**
      - **Then do:**
        - Change Pc: P-Type Anomaly
      - **If the following is true:**
        - Is Artificial Planet: **yes**
      - **Then do:**
        - Spawn Habitat Cracker Effect: **yes**
        - Change Pc: Ringworld
      - **Otherwise, if:**
        - Habitable Planet: **no**
        - Is Star: **no**
      - **Then do:**
        - **Randomly choose one of:**
          - **50:**
            - Change Pc: Shattered Planet
          - **50:**
            - Change Pc: Broken Planet
      - **Otherwise:**
        - **Randomly choose one of:**
          - **33:**
            - Change Pc: Shattered Planet
          - **33:**
            - Change Pc: Shattered Planet
          - **33:**
            - Change Pc: Broken Planet
    - **Every System Megastructure:**
      - Remove Megastructure: This
    - **Every Ship In System:**
      - Destroy Ship: THIS

## Options (1)

1. We have failed to stop him.

## Option 1 of 1: We have failed to stop him.

Button text key: `STH_galactic_features.3028.a`

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_features.3027`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3027.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_galactic_features.3027`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3027.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.3027`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3027.md)
- depth 1: [Failed to Reach Soran in Time](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3028.md) (`STH_galactic_features.3028`) <- **this event**
- depth 1: [Wrong Choice of Planet](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3029.md) (`STH_galactic_features.3029`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
