# Diplomatic Outreach

- **Type:** Event
- **ID:** `STH_hero_mission.18`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.18](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.18)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Diplomatic Outreach (text key `STH_hero_mission.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

Failing to transport the diplomatic delegation to \[diplomatic_target1.GetName\] in the allotted time, relations between the \[Root.GetName\] and the \[diplomatic_target1.Owner.GetName\] have been severely affected, as \[diplomatic_target1.Owner.GetRulerTitle\] \[diplomatic_target1.Owner.GetRulerName\]'s administration reacts angrily to the perceived insult.

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_hero_mission.18.a`

### Effects

- Custom Gui: STH Red Option
- **Target "diplomatic target1.owner":**
  - Apply opinion modifier *"opinion_very_concerned"* towards The root scope
  - ***Behind the scenes:***
    - Trigger event [STH_hero_mission.19](https://www.stnewhorizons.org/ai/events/STH_hero_mission.19.md)

### Triggers events

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.19.md) (`STH_hero_mission.19`)

## Triggers (1)

Events this event fires:

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.19.md) (`STH_hero_mission.19`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.18.md) (`STH_hero_mission.18`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.18.md) (`STH_hero_mission.18`) <- **this event**
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.19.md) (`STH_hero_mission.19`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
