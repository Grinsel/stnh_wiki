# STH_galactic_features.106

- **Type:** Event
- **ID:** `STH_galactic_features.106`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.106](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.106)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_features_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country type is **Altamid**
- Target "altamidPlayerCountry" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Target "altamidPlayerCountry":**
    - **For any owned planet where:**
      - **The star system:**
        - starbase exists
        - **Not:** Is the same as Target "altamidPlayerCountry.capital star"
      - **Starbase:**
        - Has Starbase Size: more than starbase_outpost
- **Then do:**
  - **Queue Actions:**
    - **Find Closest System:**
      - **Trigger:**
        - Id: STH Galactic Features.106.Trigger.1
        - starbase exists
        - **Not:** Is the same as Target "altamidPlayerCountry.capital star"
        - **Any System Planet:**
          - The owner exists
          - **The owner:**
            - Is the same as Target "altamidPlayerCountry"
      - **Found System:**
        - Move To: THIS
    - **Find Closest Planet:**
      - **Trigger:**
        - Id: STH Galactic Features.106.Trigger.2
        - The owner exists
        - Is a colony
        - **The owner:**
          - Is the same as Target "altamidPlayerCountry"
      - **Found Planet:**
        - Orbit Planet: THIS
- **Otherwise:**
  - **Queue Actions:**
    - **Find Closest System:**
      - **Trigger:**
        - Id: STH Galactic Features.106.Trigger.3
        - **Any System Planet:**
          - The owner exists
          - Is a colony
          - **The owner:**
            - Is the same as Target "altamidPlayerCountry"
      - **Found System:**
        - Move To: THIS
    - **Find Closest Planet:**
      - **Trigger:**
        - Id: STH Galactic Features.106.Trigger.4
        - Is a colony
        - **The owner:**
          - Is the same as Target "altamidPlayerCountry"
      - **Found Planet:**
        - Orbit Planet: THIS
- Trigger event [STH_galactic_features.106](https://www.stnewhorizons.org/ai/events/STH_galactic_features.106.md) after 90 days

## Triggered By (2)

Events that fire this event:

- [The Swarm](https://www.stnewhorizons.org/ai/events/STH_galactic_features.105.md) (`STH_galactic_features.105`) - via its own effects (not a specific option)
- [`STH_galactic_features.106`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.106.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_galactic_features.106`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.106.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_galactic_features.112`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.112.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.112`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.112.md)
- depth 1: [The Swarm](https://www.stnewhorizons.org/ai/events/STH_galactic_features.105.md) (`STH_galactic_features.105`)
- depth 2: [`STH_galactic_features.106`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.106.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
