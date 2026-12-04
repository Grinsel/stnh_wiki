# Never let them take you off the bridge of that ship

- **Type:** Event
- **ID:** `STH_galactic_features.3044`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3044](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3044)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Never let them take you off the bridge of that ship (text key `STH_galactic_features.3044.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nexus_hero_lives` ([image](https://www.stnewhorizons.org/pictures/nexus_hero_dies.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

As the dust settles on the battle, the torpedo remains locked in the firing chamber, Soran lies defeated, \[veridian_ship_leader.GetName\] looks around to celebrate with \[leader_stuck_in_nexus.GetName\] finding them, the two leaders embrace knowing that they have saved the lives of an innocent civilization, who may never even know their names.

## Description variant 2 of 2

As the dust settles on the battle, the torpedo remains locked in the firing chamber, Soran lies defeated, \[veridian_ship_leader.GetName\] looks to the skies to see the Nexus pass safely overhead, for just a fleeting moment they wonder what it would have been like had they remained in that blissful place.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"guinan"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:ElaurianSpecies
    - Name: Guinan
    - Gender: Female
    - +240 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Meticulous
      - Trait: Spark of Genius
      - Trait: Decisive Action
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"fixPortrait"*
      - Change Leader Portrait: Guinan
      - Set leader flag *"guinan"*
      - Hero Recruit Message: **yes**
      - Set leader flag *"sthero1"*

## Options (2)

1. This is what we do.
2. This is what we do.

## Option 1 of 2: This is what we do.

Button text key: `STH_galactic_features.3044.a`

### Shows if

The option is only shown if:

- Country flag *"generations_nexus_partner"* is set

### Effects

- Large Scaling Unity Reward: **yes**
- Large Scaling Crew Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"old_hero_back_from_nexus"* is set
  - **If the following is true:**
    - Has trait **Legendary Admiral**
  - **Then do:**
    - +200 Add Experience
  - **If the following is true:**
    - Has trait **Elite Admiral**
  - **Then do:**
    - Lose trait: **Elite Admiral**
    - Gain trait: **Elite Admiral**
  - **If the following is true:**
    - **None of these:**
      - Has trait **Hero**
      - Has trait **Elite Admiral**
      - Has trait **Legendary Admiral**
  - **Then do:**
    - Gain trait: **Hero**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"veridian_ship_leader"* is set
  - **If the following is true:**
    - Has trait **Legendary Admiral**
  - **Then do:**
    - +200 Add Experience
  - **If the following is true:**
    - Has trait **Elite Admiral**
  - **Then do:**
    - Lose trait: **Elite Admiral**
    - Gain trait: **Legendary Admiral**
  - **If the following is true:**
    - **None of these:**
      - Has trait **Hero**
      - Has trait **Elite Admiral**
      - Has trait **Legendary Admiral**
  - **Then do:**
    - Gain trait: **Hero**
- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"enterpriseD_crash"* is set
  - **Then do:**
    - Trigger event [STH_galactic_features.3046](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3046.md)

### Triggers events

- [Crash Landing](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3046.md) (`STH_galactic_features.3046`)

## Option 2 of 2: This is what we do.

Button text key: `STH_galactic_features.3044.a`

### Shows if

The option is only shown if:

- Country flag *"generations_nexus_solo"* is set

### Effects

- Large Scaling Unity Reward: **yes**
- Large Scaling Crew Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"veridian_ship_leader"* is set
  - **If the following is true:**
    - Has trait **Legendary Admiral**
  - **Then do:**
    - +400 Add Experience
  - **If the following is true:**
    - Has trait **Elite Admiral**
  - **Then do:**
    - Lose trait: **Elite Admiral**
    - Gain trait: **Elite Admiral**
  - **If the following is true:**
    - **None of these:**
      - Has trait **Hero**
      - Has trait **Elite Admiral**
      - Has trait **Legendary Admiral**
  - **Then do:**
    - Gain trait: **Hero**
- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"enterpriseD_crash"* is set
  - **Then do:**
    - Trigger event [STH_galactic_features.3046](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3046.md)

### Triggers events

- [Crash Landing](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3046.md) (`STH_galactic_features.3046`)

## Triggered By (1)

Events that fire this event:

- [Sometimes it takes courage to try](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md) (`STH_galactic_features.3042`) - via option 1 "Take the Doctor on together.", option 2 "Attempt to stop the Doctor."

## Triggers (1)

Events this event fires:

- [Crash Landing](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3046.md) (`STH_galactic_features.3046`) - from option 1, option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`)
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`)
- depth 2: [So many things unfinished in our lives](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3037.md) (`STH_galactic_features.3037`)
- depth 3: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3038.md) (`STH_galactic_features.3038`)
- depth 4: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3039.md) (`STH_galactic_features.3039`)
- depth 5: [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`)
- depth 6: [Sometimes it takes courage to try](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md) (`STH_galactic_features.3042`)
- depth 7: [Never let them take you off the bridge of that ship](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3044.md) (`STH_galactic_features.3044`) <- **this event**

## Flags set by this event

`fixPortrait`, `guinan`, `sthero1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
