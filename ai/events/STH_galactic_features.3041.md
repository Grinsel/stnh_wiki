# Who am I to argue with history?

- **Type:** Event
- **ID:** `STH_galactic_features.3041`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3041](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3041)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Who am I to argue with history? (text key `STH_galactic_features.3041.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nexus_hero` ([image](https://www.stnewhorizons.org/pictures/nexus_hero.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Breaking free of the Nexus' grasp \[veridian_ship_leader.GetName\] finds themself in another person's experience, exploring further they find \[leader_stuck_in_nexus.GetName\], thought lost many years ago. Approaching the lost hero \[veridian_ship_leader.GetName\] attempts to convince the lost hero to return with them to face Soran and save the galaxy one last time.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is the same as Target "veridian ship leader"
  - +300 Add Experience

## Options (2)

1. Bring them with you.
2. Leave them in peace.

## Option 1 of 2: Bring them with you.

Button text key: `STH_galactic_features.3041.a`

### Effects

- Set country flag *"generations_nexus_partner"*
- **Pick a random owned leader:**
  - **Where:**
    - Is the same as Target "veridian ship leader"
  - +300 Add Experience
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"veridian_fleet"* is set
  - Set Leader: Event Target:Veridian Ship Leader
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - **Not:** The leader exists
  - Assign leader: Target "leader stuck in nexus"
- **Pick a random owned leader:**
  - **Where:**
    - Is the same as Target "leader stuck in nexus"
  - Set leader flag *"old_hero_back_from_nexus"*
  - +300 Add Experience
  - **Randomly choose one of:**
    - **85:**
    - **15:**
      - Gain trait: **Post-traumatic Stress**
- Trigger event [STH_galactic_features.3042](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md)

### Triggers events

- [Sometimes it takes courage to try](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md) (`STH_galactic_features.3042`)

### Flags set

`generations_nexus_partner`, `old_hero_back_from_nexus`

## Option 2 of 2: Leave them in peace.

Button text key: `STH_galactic_features.3041.b`

### Effects

- Set country flag *"generations_nexus_solo"*
- **Pick a random owned leader:**
  - **Where:**
    - Is the same as Target "veridian ship leader"
  - +300 Add Experience
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"veridian_fleet"* is set
  - Set Leader: Event Target:Veridian Ship Leader
- Trigger event [STH_galactic_features.3042](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md)

### Triggers events

- [Sometimes it takes courage to try](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md) (`STH_galactic_features.3042`)

### Flags set

`generations_nexus_solo`

## Triggered By (1)

Events that fire this event:

- [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`) - via option 2 "Break free of its hold."

## Triggers (1)

Events this event fires:

- [Sometimes it takes courage to try](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md) (`STH_galactic_features.3042`) - from option 1, option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`)
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`)
- depth 2: [So many things unfinished in our lives](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3037.md) (`STH_galactic_features.3037`)
- depth 3: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3038.md) (`STH_galactic_features.3038`)
- depth 4: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3039.md) (`STH_galactic_features.3039`)
- depth 5: [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`)
- depth 6: [Who am I to argue with history?](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3041.md) (`STH_galactic_features.3041`) <- **this event**

## Flags set by this event

`generations_nexus_partner`, `generations_nexus_solo`, `old_hero_back_from_nexus`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
