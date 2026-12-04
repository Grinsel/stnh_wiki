# Diplomat Escort

- **Type:** Event
- **ID:** `STH_militaryship.107`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.107](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.107)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Diplomat Escort (text key `STH_militaryship.107.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Initial talks with \[militarymission_escort_country1.GetName\] have gone well thanks to the efforts of both teams at the conference, \[militarymission_escort_country1.GetRulerTitle\] \[militarymission_escort_country1.GetRulerName\] has recommended that we lead the mission and deliver the diplomats to \[militarymission_escort_country2.Capital.GetName\] for the second round of the negotiations. This is a very good start to proceedings.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"diplomacyHeroLeader1"*
  - **Set Timed Leader Flag:**
    - Flag: DiplomacyHeroLeader1
    - `days = 360`

## Options (1)

1. Set a course for \[militarymission_escort_country2.Capital.GetName\].

## Option 1 of 1: Set a course for \[militarymission_escort_country2.Capital.GetName\].

Button text key: `STH_militaryship.107.a`

### Effects

- Custom Gui: STH Green Option
- **The leader:**
  - +200 Add Experience
- **Enable special project:**
  - Name: Diplomatic Conference Part 2
  - Location: Event Target:Militarymission Escort Target2
  - Owner: Root
- **Enable special project:**
  - Name: Diplomatic Conference Part 2
  - Location: Event Target:Militarymission Escort Target2
  - Owner: Root
- **Pick a random country:**
  - **Where:**
    - Country flag *"militarymission_escort_country1"* is set
  - Trigger event [STH_militaryship.108](https://www.stnewhorizons.org/ai/events/STH_militaryship.108.md)
  - Apply opinion modifier *"opinion_small_boost"* towards The root scope -> The owner
- **Pick a random country:**
  - **Where:**
    - Country flag *"militarymission_escort_country2"* is set
  - Trigger event [STH_militaryship.109](https://www.stnewhorizons.org/ai/events/STH_militaryship.109.md)
- **The owner:**
  - **Randomly choose one of:**
    - **90:**
    - **10:**
      - Trigger event [STH_militaryship.250](https://www.stnewhorizons.org/ai/events/STH_militaryship.250.md) after 2 days

### Triggers events

- [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.108.md) (`STH_militaryship.108`)
- [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.109.md) (`STH_militaryship.109`)
- [Diplomatic Convoy under siege](https://www.stnewhorizons.org/ai/events/STH_militaryship.250.md) (`STH_militaryship.250`)

## Triggered By (2)

Events that fire this event:

- [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.106.md) (`STH_militaryship.106`) - via option 1 "Agree to Phase 2."
- [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.114.md) (`STH_militaryship.114`) - via option 2 "Agree to Phase 2."

## Triggers (3)

Events this event fires:

- [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.108.md) (`STH_militaryship.108`) - from option 1
- [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.109.md) (`STH_militaryship.109`) - from option 1
- [Diplomatic Convoy under siege](https://www.stnewhorizons.org/ai/events/STH_militaryship.250.md) (`STH_militaryship.250`) - from option 1

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`)
- depth 1: [`STH_militaryship.105`](https://www.stnewhorizons.org/ai/events/STH_militaryship.105.md)
- depth 2: [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.106.md) (`STH_militaryship.106`)
- depth 3: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.107.md) (`STH_militaryship.107`) <- **this event**

## Flags set by this event

`diplomacyHeroLeader1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
