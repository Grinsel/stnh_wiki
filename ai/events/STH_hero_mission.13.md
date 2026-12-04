# Diplomatic Outreach

- **Type:** Event
- **ID:** `STH_hero_mission.13`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.13](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Diplomatic Outreach (text key `STH_hero_mission.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

A \[diplomacyHeroLeader1.Owner.GetName\] led diplomatic conference on \[diplomatic_target1.GetName\] has succeeded beyond initial expectations, leaving relations between the \[Root.GetName\] and the \[diplomatic_target1.Owner.GetName\] substantially improved.

The initial breakout sessions were productive and hinted at a number of mutually beneficial agreements between the two powers, and by the end of the second week, it became clear that the main objectives of the conference would be met, due to the colossal efforts of Captain \[diplomacyHeroLeader1.GetName\] to facilitate the negotiations.

So impressed with the \[diplomacyHeroLeader1.Owner.GetName\] delegation were many on \[diplomatic_target1.GetName\], that \[Root.GetRulerTitle\] \[Root.GetRulerName\] is under pressure from the diplomatic establishment to offer more substantial cooperation, from trade rights to officer exchange programmes.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Owner Species:**
  - Remember this as target *"heroDiplo1Species"*

## Options (2)

1. Authorise the additional agreements.
2. Stick to the original terms.

## Option 1 of 2: Authorise the additional agreements.

Button text key: `STH_hero_mission.13.a`

### Effects

- **Target "diplomacyHeroLeader1.owner":**
  - **Randomly choose one of:**
    - **10:**
      - **Create a new leader:**
        - Class: Scientist
        - Species: Event Target:HeroDiplo1Species
        - Name:
        - +1 Skill
      - **The newly created leader:**
        - Remember this as target *"giftedLeader"*
      - ***Behind the scenes:***
        - Trigger event [STH_hero_mission.15](https://www.stnewhorizons.org/ai/events/STH_hero_mission.15.md)
    - **10:**
      - **Create a new leader:**
        - Class: Commander
        - Species: Event Target:HeroDiplo1Species
        - Name:
        - +1 Skill
      - **The newly created leader:**
        - Remember this as target *"giftedLeader"*
      - ***Behind the scenes:***
        - Trigger event [STH_hero_mission.16](https://www.stnewhorizons.org/ai/events/STH_hero_mission.16.md)
    - **10:**
      - **Create a new leader:**
        - Class: General
        - Species: Event Target:HeroDiplo1Species
        - Name:
        - +1 Skill
      - **The newly created leader:**
        - Remember this as target *"giftedLeader"*
      - ***Behind the scenes:***
        - Trigger event [STH_hero_mission.17](https://www.stnewhorizons.org/ai/events/STH_hero_mission.17.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x20)** if
  - **Opinion:**
    - Who: Event Target:DiplomacyHeroLeader1.Owner
    - Value: more than 100

### Triggers events

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.15.md) (`STH_hero_mission.15`)
- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.16.md) (`STH_hero_mission.16`)
- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.17.md) (`STH_hero_mission.17`)

## Option 2 of 2: Stick to the original terms.

Button text key: `STH_hero_mission.13.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

## Triggered By (1)

Events that fire this event:

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.12.md) (`STH_hero_mission.12`) - via option 1 "Excellent."

## Triggers (3)

Events this event fires:

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.15.md) (`STH_hero_mission.15`) - from option 1
- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.16.md) (`STH_hero_mission.16`) - from option 1
- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.17.md) (`STH_hero_mission.17`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.12.md) (`STH_hero_mission.12`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.12.md) (`STH_hero_mission.12`)
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.13.md) (`STH_hero_mission.13`) <- **this event**
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.15.md) (`STH_hero_mission.15`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.16.md) (`STH_hero_mission.16`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.17.md) (`STH_hero_mission.17`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
