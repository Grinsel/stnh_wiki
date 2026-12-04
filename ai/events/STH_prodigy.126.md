# STH_prodigy.126

- **Type:** Event
- **ID:** `STH_prodigy.126`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.126](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.126)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_prodigy_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"vau_nakat_homeworld"* is set
  - Remember this as target *"solum_system"*
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Is a colony
  - **The star system:**
    - Remember this as target *"prodigy_system"*
- **If the following is true:**
  - **Not:** Global flag *"wormhole_to_solum"* is set
- **Then do:**
  - Set global flag *"wormhole_to_solum"*
  - Add Seen Bypass Type: Wormhole
  - **Target "prodigy system":**
    - **If the following is true:**
      - Has Natural Wormhole: **no**
    - **Then do:**
      - **Spawn Natural Wormhole:**
        - Bypass Type: Wormhole
        - Random Pos: **no**
        - +100 Orbit Angle
        - -150 Orbit Distance
  - **Target "solum system":**
    - **If the following is true:**
      - Has Natural Wormhole: **no**
    - **Then do:**
      - **Spawn Natural Wormhole:**
        - Bypass Type: Wormhole
        - Random Pos: **no**
        - +360 Orbit Angle
        - +20 Orbit Distance
      - Link Wormholes: Event Target:Prodigy System

## Triggered By (1)

Events that fire this event:

- [A message of Peace from Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.125.md) (`STH_prodigy.125`) - via option 1 "Understood."

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [A message of Peace from Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.125.md) (`STH_prodigy.125`)
- depth 3: [`STH_prodigy.126`](https://www.stnewhorizons.org/ai/events/STH_prodigy.126.md) <- **this event**

## Flags set by this event

`wormhole_to_solum`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
