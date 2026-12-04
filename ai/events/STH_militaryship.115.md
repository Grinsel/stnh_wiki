# Diplomat Escort - Mission completed!

- **Type:** Event
- **ID:** `STH_militaryship.115`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.115](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.115)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Diplomat Escort - Mission completed! (text key `STH_militaryship.115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Feedback from our teams on \[militarymission_escort_country2.Capital.GetName\] is overwhelmingly positive with officials from both worlds responding positively to the hard work of our diplomatic teams under \[militarymissionLeader1.GetName\] and \[militarymissionEnvoy1.GetName\] there has been a significant boost in public opinion between all countries at the table. Our diplomatic standing in the galaxy will surely rise from this grand success.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"diplomacyHeroLeader1"*

## Options (1)

1. Fantastic.

## Option 1 of 1: Fantastic.

Button text key: `STH_militaryship.115.a`

### Effects

- Custom Gui: STH Green Option
- **The leader:**
  - +400 Add Experience
  - Lose trait: **Leader is Escorting a Diplomat**
- Remove fleet flag *"fleet_envoy_transport"*
- **Target "militarymission escort country2":**
  - ***Behind the scenes:***
    - Trigger event [STH_militaryship.116](https://www.stnewhorizons.org/ai/events/STH_militaryship.116.md) after 1 days
  - Apply opinion modifier *"opinion_large_boost"* towards The root scope -> The owner
  - Apply opinion modifier *"opinion_large_boost"* towards Target "militarymission escort country1"
- **Target "militarymission escort country1":**
  - ***Behind the scenes:***
    - Trigger event [STH_militaryship.116](https://www.stnewhorizons.org/ai/events/STH_militaryship.116.md) after 1 days
  - Apply opinion modifier *"opinion_large_boost"* towards Target "militarymission escort country2"
  - Apply opinion modifier *"opinion_large_boost"* towards The root scope -> The owner
- **The source -> The owner:**
  - Apply opinion modifier *"opinion_large_boost"* towards Target "militarymission escort country2"
  - Apply opinion modifier *"opinion_large_boost"* towards Target "militarymission escort country1"
- **The owner:**
  - **Randomly choose one of:**
    - **95:**
    - **5:**
      - Trigger event [STH_militaryship.252](https://www.stnewhorizons.org/ai/events/STH_militaryship.252.md) after 2 days

### Triggers events

- [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.116.md) (`STH_militaryship.116`)
- [Diplomatic Convoy under siege](https://www.stnewhorizons.org/ai/events/STH_militaryship.252.md) (`STH_militaryship.252`)

## Triggers (2)

Events this event fires:

- [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.116.md) (`STH_militaryship.116`) - from option 1
- [Diplomatic Convoy under siege](https://www.stnewhorizons.org/ai/events/STH_militaryship.252.md) (`STH_militaryship.252`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.115.md) (`STH_militaryship.115`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.115.md) (`STH_militaryship.115`) <- **this event**
- depth 1: [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.116.md) (`STH_militaryship.116`)
- depth 1: [Diplomatic Convoy under siege](https://www.stnewhorizons.org/ai/events/STH_militaryship.252.md) (`STH_militaryship.252`)
- depth 2: [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.117.md) (`STH_militaryship.117`)
- depth 2: [Diplomat Escort - Total Failure!](https://www.stnewhorizons.org/ai/events/STH_militaryship.119.md) (`STH_militaryship.119`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
