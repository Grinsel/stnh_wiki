# Mysterious Signal Detected

- **Type:** Event
- **ID:** `STH_cause_effect.102`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.102](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** Mysterious Signal Detected (text key `STH_cause_effect.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `Root`
- **Picture:** `andorian_room` ([image](https://www.stnewhorizons.org/pictures/andorian_room.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description

Greetings, I'm glad you're listening, our long-range scans have detected an unusual reading close to \[investigation_target_c_e.GetName\], the USS Bozeman has recently been refitted with an upgraded sensor suite and would be the ideal ship to carry out this investigation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"morgan_bateson"* is set
  - Remember this as target *"bateson_leader"*
- **Random System Within Border:**
  - **Where:**
    - space_owner exists
    - Is Capital System: **no**
    - **Any System Planet:**
      - Is not a colony
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Is Inside Nebula: **yes**
  - **Random System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Set Carrier Flag: Investigation Target C E
    - Remember this as target *"investigation_target_c_e"*

## Options (1)

1. Send the Bozeman.

## Option 1 of 1: Send the Bozeman.

Button text key: `STH_cause_effect.102.a`

### Effects

- **Enable special project:**
  - Name: Unusual temporal distortion
  - Location: Event Target:Investigation Target C E
- **Create a new fleet:**
  - Name: USS Bozeman
  - **Effect:**
    - Transfer ownership to: Target "united federation of planets"
    - **Create Ship Design:**
      - Design: Bozeman
    - **Create a new ship:**
      - Name: USS Bozeman NCC-1941
      - Design: Last Created Design
      - Graphical Culture: In Federation
    - Set Location: Event Target:United Federation Of Planets.Capital Scope
    - Set Fleet Stance: Aggressive
    - Assign leader: Target "bateson leader"

## Triggered By (2)

Events that fire this event:

- [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md) - via its own effects (not a specific option)
- [`STH_hero_leader_tng.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md)
- depth 2: [Mysterious Signal Detected](https://www.stnewhorizons.org/ai/events/STH_cause_effect.102.md) (`STH_cause_effect.102`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
