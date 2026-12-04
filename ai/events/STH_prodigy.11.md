# Fleets compromised by the Construct

- **Type:** Event
- **ID:** `STH_prodigy.11`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.11](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Fleets compromised by the Construct (text key `STH_prodigy.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_wormhole` ([image](https://www.stnewhorizons.org/pictures/prodigy_wormhole.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

As the Vau N'Akat's plans begin to come into effect as they declare war against us, the Construct's virus begins to take effect on a number of our ships, with their systems quickly succumbing and the vessels joining the Vau N'Akat's fleets against us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"prodigy_target_country"*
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

## Options (1)

1. We are now at war.

## Option 1 of 1: We are now at war.

Button text key: `STH_prodigy.11.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"vau_nakat_order"* is set
  - **Declare War:**
    - **Target:** event_target:prodigy_target_country
    - Attacker War Goal: Wg Fe Cleanse Border Worlds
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
- ***Behind the scenes:***
  - Trigger event [STH_prodigy.12](https://www.stnewhorizons.org/ai/events/STH_prodigy.12.md) after 10 days (random delay up to 2 days)

### Triggers events

- [Ships fall prey to the Construct](https://www.stnewhorizons.org/ai/events/STH_prodigy.12.md) (`STH_prodigy.12`)

### Flags set

`wormhole_to_solum`

## Triggered By (1)

Events that fire this event:

- [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`) - via option 1 "Battle Stations."

## Triggers (1)

Events this event fires:

- [Ships fall prey to the Construct](https://www.stnewhorizons.org/ai/events/STH_prodigy.12.md) (`STH_prodigy.12`) - from option 1

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Fleets compromised by the Construct](https://www.stnewhorizons.org/ai/events/STH_prodigy.11.md) (`STH_prodigy.11`) <- **this event**

## Flags set by this event

`wormhole_to_solum`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
