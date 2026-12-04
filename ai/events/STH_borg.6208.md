# STH_borg.6208

- **Type:** Event
- **ID:** `STH_borg.6208`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6208](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6208)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- Is an Assimilator empire
- The source exists
- The source's source exists
- **The source:**
  - Has active modifier **Ship under threat of assimilation**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **Randomly choose one of:**
      - **33:**
        - **Assimilate Leader:**
          - Assimilator: Root
      - **67:**
- **If the following is true:**
  - **The source:**
    - Is Large Ship Size: **yes**
- **Then do:**
  - **The source:**
    - Destroy Ship: This
  - **If the following is true:**
    - Has researched **The Solidity of the Cube**
    - Has researched **A Resilient Cube**
    - Has researched **Unity of the Hive**
  - **Then do:**
    - **Randomly choose one of:**
      - **34:**
        - Spawn Borg Single Cube: **yes**
      - **33:**
        - Spawn Borg Single Tactical: **yes**
      - **33:**
        - Spawn Borg Single Super: **yes**
  - **Otherwise, if:**
    - Has researched **The Solidity of the Cube**
  - **Then do:**
    - Spawn Borg Single Cube: **yes**
  - **Otherwise:**
    - Gain Alloys +500, Dilithium +150, Trained Officers +200
- **Otherwise, if:**
  - **The source:**
    - Is Medium Ship Size: **yes**
- **Then do:**
  - **The source:**
    - Destroy Ship: This
  - **If the following is true:**
    - Has researched **The Geometry of the Pyramid**
    - Has researched **The Perfection of the Sphere**
    - Has researched **The Intricacy of the Diamond**
  - **Then do:**
    - **Randomly choose one of:**
      - **34:**
        - Spawn Borg Single Pyramid: **yes**
      - **33:**
        - Spawn Borg Single Sphere: **yes**
      - **33:**
        - Spawn Borg Single Diamond: **yes**
  - **Otherwise, if:**
    - Has researched **The Geometry of the Pyramid**
  - **Then do:**
    - Spawn Borg Single Pyramid: **yes**
  - **Otherwise:**
    - Gain Alloys +250, Dilithium +75, Trained Officers +100
- **Otherwise:**
  - **The source:**
    - Destroy Ship: This
  - **If the following is true:**
    - Has researched **The Agility of the Cone**
  - **Then do:**
    - **Randomly choose one of:**
      - **50:**
        - Spawn Borg Single Probe: **yes**
      - **50:**
        - Spawn Borg Single Scout: **yes**
  - **Otherwise:**
    - Gain Alloys +100, Dilithium +25, Trained Officers +50
- **The source's source:**
  - Trigger event [STH_borg.6205](https://www.stnewhorizons.org/ai/events/STH_borg.6205.md)

## Triggered By (1)

Events that fire this event:

- [Borg presence detected on our ship](https://www.stnewhorizons.org/ai/events/STH_borg.6201.md) (`STH_borg.6201`) - via option 2 "Prepare to defend the ship."

## Triggers (1)

Events this event fires:

- [Ship lost to the Borg Collective](https://www.stnewhorizons.org/ai/events/STH_borg.6205.md) (`STH_borg.6205`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_borg.6200`](https://www.stnewhorizons.org/ai/events/STH_borg.6200.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.6200`](https://www.stnewhorizons.org/ai/events/STH_borg.6200.md)
- depth 1: [Borg presence detected on our ship](https://www.stnewhorizons.org/ai/events/STH_borg.6201.md) (`STH_borg.6201`)
- depth 2: [Assimilation target destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.6006.md) (`STH_borg.6006`)
- depth 2: [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6203.md) (`STH_borg.6203`)
- depth 2: [Ship repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.6206.md) (`STH_borg.6206`)
- depth 2: [Assimilation target lost](https://www.stnewhorizons.org/ai/events/STH_borg.6207.md) (`STH_borg.6207`)
- depth 2: [`STH_borg.6208`](https://www.stnewhorizons.org/ai/events/STH_borg.6208.md) <- **this event**
- depth 3: [Ship lost to the Borg Collective](https://www.stnewhorizons.org/ai/events/STH_borg.6205.md) (`STH_borg.6205`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
