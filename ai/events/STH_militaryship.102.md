# Diplomat Escort

- **Type:** Event
- **ID:** `STH_militaryship.102`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.102](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.102)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Diplomat Escort (text key `STH_militaryship.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Initial talks with \[militarymission_escort_country1.GetName\] have not gone well, \[militarymission_escort_country1.GetRulerName\] was not satisfied that our diplomatic team could successfully protect the interests of the their people or provide satisfactory protection for their envoys. They will not be enlisting our help as mediators and escorts and in further bad news this incident has harmed relations between us and our hosts.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"militarymissionLeader1"*

## Options (2)

1. Terrible news.
2. Ask \[militarymissionLeader1.GetName\] to salvage something.

## Option 1 of 2: Terrible news.

Button text key: `STH_militaryship.102.a`

### Effects

- Custom Gui: STH Red Option
- **The leader:**
  - +50 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"militarymission_escort_country1"* is set
  - ***Behind the scenes:***
    - Trigger event [STH_militaryship.103](https://www.stnewhorizons.org/ai/events/STH_militaryship.103.md)
  - Apply opinion modifier *"opinion_concerned"* towards The root scope -> The owner

### Triggers events

- [Diplomat Escort - Failure](https://www.stnewhorizons.org/ai/events/STH_militaryship.103.md) (`STH_militaryship.103`)

## Option 2 of 2: Ask \[militarymissionLeader1.GetName\] to salvage something.

Button text key: `STH_militaryship.102.b`

### Requires

The option can only be picked if:

- **Any one of:**
  - **The leader:**
    - Is Hero: **yes**
  - **The owner:**
    - **Has Country Resource:**
      - Type: Energy Credits
      - Amount: more than 74
    - **Has Country Resource:**
      - Type: Influence
      - Amount: more than 14

### Effects

- Custom Gui: STH Blue Option
- **The leader:**
  - +100 Add Experience
- **The owner:**
  - Gain Energy Credits -75, Influence -15
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"militarymission_escort_country1"* is set
    - Trigger event [STH_militaryship.104](https://www.stnewhorizons.org/ai/events/STH_militaryship.104.md)
- Trigger event [STH_militaryship.105](https://www.stnewhorizons.org/ai/events/STH_militaryship.105.md) after 2 days

### Triggers events

- [Diplomat Escort - Failure](https://www.stnewhorizons.org/ai/events/STH_militaryship.104.md) (`STH_militaryship.104`)
- [`STH_militaryship.105`](https://www.stnewhorizons.org/ai/events/STH_militaryship.105.md)

## Triggers (3)

Events this event fires:

- [Diplomat Escort - Failure](https://www.stnewhorizons.org/ai/events/STH_militaryship.103.md) (`STH_militaryship.103`) - from option 1
- [Diplomat Escort - Failure](https://www.stnewhorizons.org/ai/events/STH_militaryship.104.md) (`STH_militaryship.104`) - from option 2
- [`STH_militaryship.105`](https://www.stnewhorizons.org/ai/events/STH_militaryship.105.md) - from option 2

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`) <- **this event**
- depth 1: [Diplomat Escort - Failure](https://www.stnewhorizons.org/ai/events/STH_militaryship.103.md) (`STH_militaryship.103`)
- depth 1: [Diplomat Escort - Failure](https://www.stnewhorizons.org/ai/events/STH_militaryship.104.md) (`STH_militaryship.104`)
- depth 1: [`STH_militaryship.105`](https://www.stnewhorizons.org/ai/events/STH_militaryship.105.md)
- depth 2: [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.106.md) (`STH_militaryship.106`)
- depth 3: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.107.md) (`STH_militaryship.107`)
- depth 3: [Diplomat Escort - Disaster](https://www.stnewhorizons.org/ai/events/STH_militaryship.110.md) (`STH_militaryship.110`)
- depth 4: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.108.md) (`STH_militaryship.108`)
- depth 4: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.109.md) (`STH_militaryship.109`)
- depth 4: [Diplomatic Convoy under siege](https://www.stnewhorizons.org/ai/events/STH_militaryship.250.md) (`STH_militaryship.250`)
- depth 4: [Diplomat Escort - Disaster](https://www.stnewhorizons.org/ai/events/STH_militaryship.111.md) (`STH_militaryship.111`)
- depth 4: [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.114.md) (`STH_militaryship.114`)
- depth 5: [Diplomat Escort - Rejected](https://www.stnewhorizons.org/ai/events/STH_militaryship.112.md) (`STH_militaryship.112`)
- depth 5: [`STH_militaryship.113`](https://www.stnewhorizons.org/ai/events/STH_militaryship.113.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
