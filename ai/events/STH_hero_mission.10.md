# Diplomatic Outreach

- **Type:** Event
- **ID:** `STH_hero_mission.10`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.10](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.10)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Diplomatic Outreach (text key `STH_hero_mission.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

The conference on \[diplomatic_target1.GetName\] has concluded successfully, leaving relations between the \[Root.Owner.GetName\] and the \[diplomatic_target1.Owner.GetName\] improved.

While the breakout sessions suffered initial setbacks and seemed to hint at an inability to compromise on a number of mutually beneficial agreements between the two powers, by the end of the second week, it became clear that the main objectives of the conference would be met, in part due to the efforts of Captain \[diplomacyHeroLeader1.GetName\] to facilitate the negotiations.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"diplomacyHeroLeader1"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_hero_mission.10.a`

### Effects

- Custom Gui: STH Green Option
- **The leader:**
  - +100 Add Experience
- **Target "diplomatic target1.owner":**
  - ***Behind the scenes:***
    - Trigger event [STH_hero_mission.11](https://www.stnewhorizons.org/ai/events/STH_hero_mission.11.md)
  - Apply opinion modifier *"opinion_small_boost"* towards The root scope -> The owner
- **The owner:**
  - **Randomly choose one of:**
    - **95:**
    - **5:**
      - Trigger event [STH_hero_mission.20](https://www.stnewhorizons.org/ai/events/STH_hero_mission.20.md) after 1 days

### Triggers events

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.11.md) (`STH_hero_mission.11`)
- [Rebels attack!](https://www.stnewhorizons.org/ai/events/STH_hero_mission.20.md) (`STH_hero_mission.20`)

## Triggers (2)

Events this event fires:

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.11.md) (`STH_hero_mission.11`) - from option 1
- [Rebels attack!](https://www.stnewhorizons.org/ai/events/STH_hero_mission.20.md) (`STH_hero_mission.20`) - from option 1

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.2.md) (`STH_hero_mission.2`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.2.md) (`STH_hero_mission.2`)
- depth 1: [Rebels attack!](https://www.stnewhorizons.org/ai/events/STH_hero_mission.20.md) (`STH_hero_mission.20`)
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.3.md) (`STH_hero_mission.3`)
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.4.md) (`STH_hero_mission.4`)
- depth 2: [Rebels attack!](https://www.stnewhorizons.org/ai/events/STH_hero_mission.22.md) (`STH_hero_mission.22`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.10.md) (`STH_hero_mission.10`) <- **this event**
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.5.md) (`STH_hero_mission.5`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.8.md) (`STH_hero_mission.8`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.11.md) (`STH_hero_mission.11`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.6.md) (`STH_hero_mission.6`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.7.md) (`STH_hero_mission.7`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.9.md) (`STH_hero_mission.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
