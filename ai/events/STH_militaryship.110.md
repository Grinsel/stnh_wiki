# Diplomat Escort - Disaster

- **Type:** Event
- **ID:** `STH_militaryship.110`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.110](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.110)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Diplomat Escort - Disaster (text key `STH_militaryship.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

The failure to turn up at the conference has angered leaders on both sides of the negotiating table and has only served to unite both sides against us and damaged the reputation of both \[militarymissionLeader1.GetName\] and \[Root.GetName\]. This is a massive opportunity to influence the state of the galaxy wasted.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"diplomacyHeroLeader1"*

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_militaryship.110.a`

### Effects

- Custom Gui: STH Red Option
- **The leader:**
  - -50 Add Experience
  - Lose trait: **Leader is Escorting a Diplomat**
- Remove fleet flag *"fleet_envoy_transport"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"militarymission_escort_country2"* is set
  - Trigger event [STH_militaryship.111](https://www.stnewhorizons.org/ai/events/STH_militaryship.111.md) after 1 days
  - Apply opinion modifier *"opinion_insult"* towards The root scope -> The owner
- **Pick a random country:**
  - **Where:**
    - Country flag *"militarymission_escort_country1"* is set
  - Trigger event [STH_militaryship.111](https://www.stnewhorizons.org/ai/events/STH_militaryship.111.md) after 1 days
  - Apply opinion modifier *"opinion_insult"* towards Target "militarymission escort country2"

### Triggers events

- [Diplomat Escort - Disaster](https://www.stnewhorizons.org/ai/events/STH_militaryship.111.md) (`STH_militaryship.111`)

## Triggered By (1)

Events that fire this event:

- [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.106.md) (`STH_militaryship.106`) - via option 2 "Reject Phase 2."

## Triggers (1)

Events this event fires:

- [Diplomat Escort - Disaster](https://www.stnewhorizons.org/ai/events/STH_militaryship.111.md) (`STH_militaryship.111`) - from option 1

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`)
- depth 1: [`STH_militaryship.105`](https://www.stnewhorizons.org/ai/events/STH_militaryship.105.md)
- depth 2: [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.106.md) (`STH_militaryship.106`)
- depth 3: [Diplomat Escort - Disaster](https://www.stnewhorizons.org/ai/events/STH_militaryship.110.md) (`STH_militaryship.110`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
