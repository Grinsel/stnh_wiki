# Diplomatic Outreach

- **Type:** Event
- **ID:** `STH_hero_mission.7`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.7](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Diplomatic Outreach (text key `STH_hero_mission.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

A \[diplomacyHeroLeader1.Owner.GetName\] led diplomatic conference on \[diplomatic_target1.GetName\] has ended in failure, leaving relations between the \[Root.GetName\] and the \[diplomacyHeroLeader1.Owner.GetName\] strained.

The first week was productive and seemed to hint at a mutually beneficial agreement between the two powers. However, by the end of the first week, the lead negotiator on \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s diplomatic team refused to work in the same room as Captain \[diplomacyHeroLeader1.GetName\] after apparently misinterpreting a joke \[diplomacyHeroLeader1.GetSheHe\] made at the negotiator's expense.

With the \[diplomacyHeroLeader1.Owner.GetName\] negotiating team unwilling to exclude the Captain, the conference ended early with few of its objectives met.

\[diplomacyHeroLeader1.Owner.GetRulerTitle\] \[diplomacyHeroLeader1.Owner.GetRulerName\] has formally apologised on behalf of the \[diplomacyHeroLeader1.Owner.GetName\], with \[Root.GetRulerTitle\] \[Root.GetRulerName\] accepting on behalf of the \[Root.GetName\].

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_hero_mission.7.a`

### Effects

- Gain Energy Credits +75, Unity +15

## Triggered By (1)

Events that fire this event:

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.5.md) (`STH_hero_mission.5`) - via option 2 "Offer the \[diplomatic_target1.Owner.GetName\] compensation."

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.2.md) (`STH_hero_mission.2`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.2.md) (`STH_hero_mission.2`)
- depth 1: [Rebels attack!](https://www.stnewhorizons.org/ai/events/STH_hero_mission.20.md) (`STH_hero_mission.20`)
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.3.md) (`STH_hero_mission.3`)
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.4.md) (`STH_hero_mission.4`)
- depth 2: [Rebels attack!](https://www.stnewhorizons.org/ai/events/STH_hero_mission.22.md) (`STH_hero_mission.22`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.10.md) (`STH_hero_mission.10`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.5.md) (`STH_hero_mission.5`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.8.md) (`STH_hero_mission.8`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.11.md) (`STH_hero_mission.11`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.6.md) (`STH_hero_mission.6`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.7.md) (`STH_hero_mission.7`) <- **this event**
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.9.md) (`STH_hero_mission.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
