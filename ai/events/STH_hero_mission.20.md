# Rebels attack!

- **Type:** Event
- **ID:** `STH_hero_mission.20`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.20](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Rebels attack! (text key `STH_hero_mission.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:diplomatic_target1`
- **Picture:** `sth_GFX_evt_maquisValJean` ([image](https://www.stnewhorizons.org/pictures/maquisValJean.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

As our teams prepare to leave the conference a group of rebel ships opposed to the recent conference appear from an undisclosed location intent on attacking our vessels to disrupt the conference.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"distress_call_ambushed"*
- ***Behind the scenes:***
  - **Target "diplomatic target1.owner":**
    - Trigger event [STH_hero_mission.22](https://www.stnewhorizons.org/ai/events/STH_hero_mission.22.md)
    - **The capital planet:**
      - Remember this as target *"target1_location"*
- **Create a new country:**
  - Name: \[Diplomatic Target1.GetName\] Rebels
  - Type: Pirate
  - Name List: PRT1
  - **Effect:**
    - Set country flag *"sth_event_country"*
- **The newly created country:**
  - Set country flag *"diplomatic_rebel_country"*
  - Remember this as target *"diplomatic_rebel_country"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Create a new fleet:**
  - **Settings:**
    - Spawn Debris: **yes**
    - Is Boss: **yes**
  - Name: Rebel Fleet
  - **Effect:**
    - +100 Set Aggro Range
    - Set Fleet Stance: Aggressive
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: Target "diplomatic rebel country"
    - Set fleet flag *"diplomatic_rebel_fleet"*
    - Remember this as target *"diplomatic_pirates"*
    - **Create a new ship:**
      - Name:
      - Design: NAME Black Earl
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
- **The newly created fleet:**
  - **Set Location:**
    - **Target:** event_target:target1_location
    - +100 Distance
    - Angle:

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_distress_call_event.4000.a`

## Triggered By (4)

Events that fire this event:

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.2.md) (`STH_hero_mission.2`) - via option 2 "Offer the \[diplomatic_target1.Owner.GetName\] compensation."
- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.5.md) (`STH_hero_mission.5`) - via option 2 "Offer the \[diplomatic_target1.Owner.GetName\] compensation."
- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.8.md) (`STH_hero_mission.8`) - via option 1 "A measure of success."
- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.10.md) (`STH_hero_mission.10`) - via option 1 "Excellent."

## Triggers (1)

Events this event fires:

- [Rebels attack!](https://www.stnewhorizons.org/ai/events/STH_hero_mission.22.md) (`STH_hero_mission.22`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.2.md) (`STH_hero_mission.2`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.2.md) (`STH_hero_mission.2`)
- depth 1: [Rebels attack!](https://www.stnewhorizons.org/ai/events/STH_hero_mission.20.md) (`STH_hero_mission.20`) <- **this event**
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.3.md) (`STH_hero_mission.3`)
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.4.md) (`STH_hero_mission.4`)
- depth 2: [Rebels attack!](https://www.stnewhorizons.org/ai/events/STH_hero_mission.22.md) (`STH_hero_mission.22`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.10.md) (`STH_hero_mission.10`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.5.md) (`STH_hero_mission.5`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.8.md) (`STH_hero_mission.8`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.11.md) (`STH_hero_mission.11`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.6.md) (`STH_hero_mission.6`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.7.md) (`STH_hero_mission.7`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.9.md) (`STH_hero_mission.9`)

## Flags set by this event

`diplomatic_rebel_country`, `diplomatic_rebel_fleet`, `distress_call_ambushed`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
