# Diplomatic Outreach

- **Type:** Event
- **ID:** `STH_hero_mission.19`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.19](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.19)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Diplomatic Outreach (text key `STH_hero_mission.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

Failing to transport a team of diplomatic delegation to \[diplomatic_target1.GetName\] in the allotted time, relations between the \[Root.GetName\] and the \[diplomacyHeroLeader1.Owner.GetName\] have been severely affected, as \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s administration reacts angrily to the perceived insult.

## Options (1)

1. This will not stand.

## Option 1 of 1: This will not stand.

Button text key: `STH_hero_mission.19.a`

## Triggered By (1)

Events that fire this event:

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.18.md) (`STH_hero_mission.18`) - via option 1 "This is a disaster."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.18.md) (`STH_hero_mission.18`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.18.md) (`STH_hero_mission.18`)
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.19.md) (`STH_hero_mission.19`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
