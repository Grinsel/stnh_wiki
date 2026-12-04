# Diplomatic Outreach

- **Type:** Event
- **ID:** `STH_hero_mission.5`
- **Listed in:** [Events > STH_hero_mission](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mission.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.5](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mission&selectedEvent=STH_hero_mission.5)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_hero_mission` (faction: generic, category: misc, 26 events)
- **Title:** Diplomatic Outreach (text key `STH_hero_mission.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_hero_mission_events.txt`

## Description

The conference on \[diplomatic_target1.GetName\] has ended in failure, leaving relations between the \[Root.Owner.GetName\] and the \[diplomatic_target1.Owner.GetName\] strained.

The first week was productive and seemed to hint at a mutually beneficial agreement between the two powers. However, by the end of the second week the lead negotiator on \[diplomatic_target1.Owner.GetRulerTitle\] \[diplomatic_target1.Owner.GetRulerName\]'s diplomatic team refused to work in the same room as Captain \[diplomacyHeroLeader1.GetName\] after apparently misinterpreting a joke \[diplomacyHeroLeader1.GetSheHe\] made at the negotiator's expense.

With the \[Root.Owner.GetName\] negotiating team unwilling to exclude the Captain, the conference ended early with few of it's objectives met.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"diplomacyHeroLeader1"*

## Options (2)

1. The mission is a failure.
2. Offer the \[diplomatic_target1.Owner.GetName\] compensation.

## Option 1 of 2: The mission is a failure.

Button text key: `STH_hero_mission.5.a`

### Effects

- Custom Gui: STH Red Option
- **The leader:**
  - +50 Add Experience
- **Target "diplomatic target1.owner":**
  - ***Behind the scenes:***
    - Trigger event [STH_hero_mission.6](https://www.stnewhorizons.org/ai/events/STH_hero_mission.6.md)
  - Apply opinion modifier *"opinion_concerned"* towards The root scope -> The owner

### Triggers events

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.6.md) (`STH_hero_mission.6`)

## Option 2 of 2: Offer the \[diplomatic_target1.Owner.GetName\] compensation.

Button text key: `STH_hero_mission.5.b`

### Requires

The option can only be picked if:

- **The owner:**
  - **Has Country Resource:**
    - Type: Energy Credits
    - Amount: more than 74
  - **Has Country Resource:**
    - Type: Unity
    - Amount: more than 14

### Effects

- Custom Gui: STH Blue Option
- **The leader:**
  - +50 Add Experience
- **The owner:**
  - Gain Energy Credits -75, Unity -15
- ***Behind the scenes:***
  - **Target "diplomatic target1.owner":**
    - Trigger event [STH_hero_mission.7](https://www.stnewhorizons.org/ai/events/STH_hero_mission.7.md)
- **The owner:**
  - **Randomly choose one of:**
    - **70:**
    - **30:**
      - Trigger event [STH_hero_mission.20](https://www.stnewhorizons.org/ai/events/STH_hero_mission.20.md) after 1 days

### Triggers events

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.7.md) (`STH_hero_mission.7`)
- [Rebels attack!](https://www.stnewhorizons.org/ai/events/STH_hero_mission.20.md) (`STH_hero_mission.20`)

## Triggers (3)

Events this event fires:

- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.6.md) (`STH_hero_mission.6`) - from option 1
- [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.7.md) (`STH_hero_mission.7`) - from option 2
- [Rebels attack!](https://www.stnewhorizons.org/ai/events/STH_hero_mission.20.md) (`STH_hero_mission.20`) - from option 2

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.2.md) (`STH_hero_mission.2`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.2.md) (`STH_hero_mission.2`)
- depth 1: [Rebels attack!](https://www.stnewhorizons.org/ai/events/STH_hero_mission.20.md) (`STH_hero_mission.20`)
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.3.md) (`STH_hero_mission.3`)
- depth 1: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.4.md) (`STH_hero_mission.4`)
- depth 2: [Rebels attack!](https://www.stnewhorizons.org/ai/events/STH_hero_mission.22.md) (`STH_hero_mission.22`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.10.md) (`STH_hero_mission.10`)
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.5.md) (`STH_hero_mission.5`) <- **this event**
- depth 2: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.8.md) (`STH_hero_mission.8`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.11.md) (`STH_hero_mission.11`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.6.md) (`STH_hero_mission.6`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.7.md) (`STH_hero_mission.7`)
- depth 3: [Diplomatic Outreach](https://www.stnewhorizons.org/ai/events/STH_hero_mission.9.md) (`STH_hero_mission.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
