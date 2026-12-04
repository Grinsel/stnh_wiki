# Diplomat Escort - Total Failure!

- **Type:** Event
- **ID:** `STH_militaryship.119`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.119](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.119)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Diplomat Escort - Total Failure! (text key `STH_militaryship.119.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

\[Root.GetRulerTitle\]! This is a disaster, the conference on \[militarymission_escort_country2.Capital.GetName\] has descended into chaos with the delegations from both sides coming to blows over the delicate trade discussions. Regrettably there is further bad news, in an attempt to get between the brawling parties our envoy \[militarymissionEnvoy1.GetName\] was killed. The loss of this member of our diplomatic service has sent waves of anger through our worlds and ripples through the quadrant.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"diplomacyHeroLeader1"*

## Options (1)

1. The mission is a failure.

## Option 1 of 1: The mission is a failure.

Button text key: `STH_militaryship.119.a`

### Effects

- Custom Gui: STH Red Option
- **The leader:**
  - -100 Add Experience
  - Lose trait: **Leader is Escorting a Diplomat**
- Remove fleet flag *"fleet_envoy_transport"*
- **The owner:**
  - Medium Fixed Influence Cost: **yes**
- **Target "militarymissionEnvoy1":**
  - **Kill leader:**
    - Show Notification: **yes**
- **Target "militarymission escort country2":**
  - ***Behind the scenes:***
    - Trigger event [STH_militaryship.116](https://www.stnewhorizons.org/ai/events/STH_militaryship.116.md) after 1 days
  - Apply opinion modifier *"opinion_insult"* towards The root scope -> The owner
  - Apply opinion modifier *"opinion_insult"* towards Target "militarymission escort country1"
- **Target "militarymission escort country1":**
  - ***Behind the scenes:***
    - Trigger event [STH_militaryship.116](https://www.stnewhorizons.org/ai/events/STH_militaryship.116.md) after 1 days
  - Apply opinion modifier *"opinion_insult"* towards Target "militarymission escort country2"
  - Apply opinion modifier *"opinion_insult"* towards The root scope -> The owner
- **Target "militarymission escort country2":**
  - Apply opinion modifier *"opinion_insult"* towards Target "militarymission escort country2"
  - Apply opinion modifier *"opinion_insult"* towards Target "militarymission escort country1"

### Triggers events

- [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.116.md) (`STH_militaryship.116`)

## Triggers (1)

Events this event fires:

- [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.116.md) (`STH_militaryship.116`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.115.md) (`STH_militaryship.115`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.115.md) (`STH_militaryship.115`)
- depth 1: [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.116.md) (`STH_militaryship.116`)
- depth 1: [Diplomatic Convoy under siege](https://www.stnewhorizons.org/ai/events/STH_militaryship.252.md) (`STH_militaryship.252`)
- depth 2: [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.117.md) (`STH_militaryship.117`)
- depth 2: [Diplomat Escort - Total Failure!](https://www.stnewhorizons.org/ai/events/STH_militaryship.119.md) (`STH_militaryship.119`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
