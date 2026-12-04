# Diplomatic Outreach

- **Type:** Event
- **ID:** `STH_hero_mission.15`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.15](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Diplomatic Outreach (text key `STH_hero_mission.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

Following the extraordinary success of the diplomatic conference on \[diplomatic_target1.GetName\], the \[diplomatic_target1.Owner.GetName\] has authorised an officer exchange programme between the two powers.

The first officer to join the scheme is Scientist \[giftedLeader.GetName\], who is now available for duty.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_hero_mission.15.a`

## Triggered By (1)

Events that fire this event:

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.13.md) (`STH_hero_mission.13`) - via option 1 "Authorise the additional agreements."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.12.md) (`STH_hero_mission.12`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.12.md) (`STH_hero_mission.12`)
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.13.md) (`STH_hero_mission.13`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.15.md) (`STH_hero_mission.15`) <- **this event**
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.16.md) (`STH_hero_mission.16`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.17.md) (`STH_hero_mission.17`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
