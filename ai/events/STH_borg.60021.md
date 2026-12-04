# Vessel has been assimilated

- **Type:** Event
- **ID:** `STH_borg.60021`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.60021](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.60021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Vessel has been assimilated (text key `STH_borg.6002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_assimilationShip1` ([image](https://www.stnewhorizons.org/pictures/assimilation1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

We have successfully completed assimilation of a captured ship. Its technology and crew now service us. The vessel has been reconfigured to match the perfection of the Borg, and is now ready for assignment at \[Root.Capital.GetName\].

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- Is an Assimilator empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has researched **The Intricacy of the Diamond**
- **Then do:**
  - **Randomly choose one of:**
    - **65:**
      - **Create a new fleet:**
        - **Settings:**
          - Can Upgrade: **yes**
          - Can Change Composition: **yes**
          - Can Change Leader: **yes**
          - Uses Naval Capacity: **yes**
        - **Effect:**
          - Transfer ownership to: The root scope
          - **Create a new ship:**
            - Random Existing Design: Sphere
            - Name:
            - Graphical Culture: Borg 01
    - **35:**
      - **Create a new fleet:**
        - **Settings:**
          - Can Upgrade: **yes**
          - Can Change Composition: **yes**
          - Can Change Leader: **yes**
          - Uses Naval Capacity: **yes**
        - **Effect:**
          - Transfer ownership to: The root scope
          - **Create a new ship:**
            - Random Existing Design: Diamond
            - Name:
            - Graphical Culture: Borg 01
- **Otherwise, if:**
  - Has researched **The Perfection of the Sphere**
- **Then do:**
  - **Randomly choose one of:**
    - **35:**
      - **Create a new fleet:**
        - **Settings:**
          - Can Upgrade: **yes**
          - Can Change Composition: **yes**
          - Can Change Leader: **yes**
          - Uses Naval Capacity: **yes**
        - **Effect:**
          - Transfer ownership to: The root scope
          - **Create a new ship:**
            - Random Existing Design: Pyramid
            - Name:
            - Graphical Culture: Borg 01
    - **65:**
      - **Create a new fleet:**
        - **Settings:**
          - Can Upgrade: **yes**
          - Can Change Composition: **yes**
          - Can Change Leader: **yes**
          - Uses Naval Capacity: **yes**
        - **Effect:**
          - Transfer ownership to: The root scope
          - **Create a new ship:**
            - Random Existing Design: Sphere
            - Name:
            - Graphical Culture: Borg 01
- **Otherwise, if:**
  - Has researched **The Geometry of the Pyramid**
- **Then do:**
  - **Create a new fleet:**
    - **Settings:**
      - Can Upgrade: **yes**
      - Can Change Composition: **yes**
      - Can Change Leader: **yes**
      - Uses Naval Capacity: **yes**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Create a new ship:**
        - Random Existing Design: Pyramid
        - Name:
        - Graphical Culture: Borg 01
- **Otherwise:**
  - **Create a new fleet:**
    - **Settings:**
      - Can Upgrade: **yes**
      - Can Change Composition: **yes**
      - Can Change Leader: **yes**
      - Uses Naval Capacity: **yes**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Create a new ship:**
        - Random Existing Design: Cone
        - Name:
        - Graphical Culture: Borg 01
- **The newly created ship:**
  - Apply modifier **"Dedicated Named Vessel"**
  - Set ship flag *"assimilated_ship"*
  - **If the following is true:**
    - **The owner:**
      - Country flag *"enhanced_borg_bombardment"* is set
  - **Then do:**
    - **The fleet:**
      - Set Fleet Bombardment Stance: Colony Harvest Enhanced
  - **Otherwise:**
    - **The fleet:**
      - Set Fleet Bombardment Stance: Colony Harvest
- **The newly created fleet:**
  - **Set Location:**
    - **Target:** Root.capital_scope
    - +100 Distance
    - Angle:

## Options (1)

1. We are the Borg.

## Option 1 of 1: We are the Borg.

Button text key: `STH_borg.6002.a`

## Triggered By (1)

Events that fire this event:

- [Hostile vessel captured](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md) (`STH_borg.6001`) - via option 1 "The vessel will service us."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md)
- depth 1: [Hostile vessel captured](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md) (`STH_borg.6001`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6002.md) (`STH_borg.6002`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60020.md) (`STH_borg.60020`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60021.md) (`STH_borg.60021`) <- **this event**
- depth 2: [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)
- depth 3: [Cube ready for deployment](https://www.stnewhorizons.org/ai/events/STH_borg.6004.md) (`STH_borg.6004`)
- depth 2: [\[This.GetName\] Under Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.7051.md) (`STH_borg.7051`)
- depth 3: [`STH_borg.7050`](https://www.stnewhorizons.org/ai/events/STH_borg.7050.md)
- depth 3: [\[This.GetName\] Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7052.md) (`STH_borg.7052`)

## Flags set by this event

`assimilated_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
