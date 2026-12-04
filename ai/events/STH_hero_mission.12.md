# Diplomatic Outreach

- **Type:** Event
- **ID:** `STH_hero_mission.12`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.12](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.12)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Diplomatic Outreach (text key `STH_hero_mission.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

The conference on \[diplomatic_target1.GetName\] has succeeded beyond initial expectations, leaving relations between the \[Root.Owner.GetName\] and the \[diplomatic_target1.Owner.GetName\] substantially improved.

The initial breakout sessions were productive and hinted at a number of mutually beneficial agreements between the two powers, and by the end of the second week, it became clear that the main objectives of the conference would be met, due to the colossal efforts of Captain \[diplomacyHeroLeader1.GetName\] to facilitate the negotiations.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"diplomacyHeroLeader1"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_hero_mission.12.a`

### Effects

- Custom Gui: STH Green Option
- **The leader:**
  - +100 Add Experience
- **Target "diplomatic target1.owner":**
  - ***Behind the scenes:***
    - Trigger event [STH_hero_mission.13](https://www.stnewhorizons.org/ai/events/STH_hero_mission.13.md)
  - Apply opinion modifier *"opinion_medium_boost"* towards The root scope -> The owner

### Triggers events

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.13.md) (`STH_hero_mission.13`)

## Triggers (1)

Events this event fires:

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.13.md) (`STH_hero_mission.13`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.12.md) (`STH_hero_mission.12`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.12.md) (`STH_hero_mission.12`) <- **this event**
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.13.md) (`STH_hero_mission.13`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.15.md) (`STH_hero_mission.15`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.16.md) (`STH_hero_mission.16`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.17.md) (`STH_hero_mission.17`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
