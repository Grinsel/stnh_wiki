# Diplomat Escort - Success

- **Type:** Event
- **ID:** `STH_militaryship.114`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.114](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.114)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Diplomat Escort - Success (text key `STH_militaryship.114.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Initial talks with \[militarymission_escort_country1.GetName\] have gone well thanks mainly to the efforts of both teams at the conference, our diplomatic service are recommending we trust \[militarymissionLeader1.GetName\] to deliver the envoys to \[militarymission_escort_country2.GetRulerName\] homeworld to begin the next phase of the talks.

## Options (2)

1. Reject Phase 2.
2. Agree to Phase 2.

## Option 1 of 2: Reject Phase 2.

Button text key: `STH_militaryship.114.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"militarymission_escort_country1"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "diplomatic target2.owner"
- **The source:**
  - Trigger event [STH_militaryship.112](https://www.stnewhorizons.org/ai/events/STH_militaryship.112.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 70`

### Triggers events

- [Diplomat Escort - Rejected](https://www.stnewhorizons.org/ai/events/STH_militaryship.112.md) (`STH_militaryship.112`)

## Option 2 of 2: Agree to Phase 2.

Button text key: `STH_militaryship.114.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"militarymission_escort_country1"* is set
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"fleet_envoy_transport"* is set
    - Trigger event [STH_militaryship.107](https://www.stnewhorizons.org/ai/events/STH_militaryship.107.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 30`

### Triggers events

- [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.107.md) (`STH_militaryship.107`)

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.113`](https://www.stnewhorizons.org/ai/events/STH_militaryship.113.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.107.md) (`STH_militaryship.107`) - from option 2
- [Diplomat Escort - Rejected](https://www.stnewhorizons.org/ai/events/STH_militaryship.112.md) (`STH_militaryship.112`) - from option 1

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`)
- depth 1: [`STH_militaryship.105`](https://www.stnewhorizons.org/ai/events/STH_militaryship.105.md)
- depth 2: [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.106.md) (`STH_militaryship.106`)
- depth 3: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.107.md) (`STH_militaryship.107`)
- depth 4: [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.114.md) (`STH_militaryship.114`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
