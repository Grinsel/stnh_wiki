# Congratulations, you look like a scratching post

- **Type:** Event
- **ID:** `STH_hero_mechanics.306`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.306](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.306)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Congratulations, you look like a scratching post (text key `STH_hero_mechanics.306.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `ROOT`
- **Picture:** `starfleetfuture_room` ([image](https://www.stnewhorizons.org/pictures/starfleetfuture_room.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

While the \[FromFrom.GetName\] was under fire, with casualties coming into sickbay at alarming regularity Doctor T'Ana was able to keep the medical team working and get the crew back to their posts as quickly as possible to ensure the ship made it out of the battle in one piece.

## Description variant 2 of 2

While investigating a rage virus, which was turning the ship's crew into mindless zombies Doctor T'Ana was able to devise a cure from the saliva of a local spider-like domesticated beast. Earning her a promotion.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: at least 225
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: at least 80
- **None of the following:**
  - **For any owned leader where:**
    - Leader flag *"drtana"* is set
- **Not:** Country flag *"drtana_spawned"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"sth_hero_leader_tana_battle"* is set
- **Then do:**
  - **FromFrom:**
    - **The leader:**
      - Remember this as target *"temp_leader"*
- **If the following is true:**
  - Country flag *"sth_hero_leader_tana_level"* is set
- **Then do:**
  - **From:**
    - Remember this as target *"temp_leader"*

## Options (2)

1. Promote the Officer.
2. Remain in current role.

## Option 1 of 2: Promote the Officer.

Button text key: `STH_hero_mechanics.302.a`

### Effects

- **If the following is true:**
  - Is Tng Era: **no**
  - Target "caitianSpecies" exists
  - **Not:** Country flag *"drtana_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:CaitianSpecies
    - Name: T'Ana
    - Gender: Female
    - +30 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - Background Planet: Event Target:CaitPlanet
    - **Traits:**
      - Trait: Medical Consultant
      - Trait: Stubborn
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"drtana"*
      - Hero Recruit Message: **yes**
      - **Change Leader Birthday:**
        - BIRTHDAY: 2317
      - Change Leader Portrait: CharTana
  - Set country flag *"drtana_spawned"*
  - *Log: "TAna Spawned"*
- **If the following is true:**
  - Is Tng Era: **yes**
  - Target "caitianSpecies" exists
  - **Not:** Country flag *"drtana_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:CaitianSpecies
    - Name: T'Ana
    - Gender: Female
    - +30 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - Background Planet: Event Target:CaitPlanet
    - **Traits:**
      - Trait: Medical Consultant
      - Trait: Stubborn
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"drtana"*
      - Hero Recruit Message: **yes**
      - Change Leader Portrait: CharTana
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2317
  - Set country flag *"drtana_spawned"*
  - *Log: "TAna Spawned"*

### Flags set

`drtana`, `drtana_spawned`

## Option 2 of 2: Remain in current role.

Button text key: `STH_hero_mechanics.302.b`

### Effects

- Set country flag *"drtana_spawned_rejected"*

### Flags set

`drtana_spawned_rejected`

## Triggered By (2)

Events that fire this event:

- [`STH_hero_mechanics.300`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.300.md) - via its own effects (not a specific option)
- [`STH_hero_mechanics.301`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.301.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_hero_mechanics.300`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.300.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_mechanics.300`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.300.md)
- depth 1: [Michael Eddington](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.302.md) (`STH_hero_mechanics.302`)
- depth 1: [Hey, batter, batter, batter, batter, batter](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.303.md) (`STH_hero_mechanics.303`)
- depth 1: [From now on, I'll make sure to give you special attention](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.304.md) (`STH_hero_mechanics.304`)
- depth 1: [I've dreamed of this for so long. Eject.](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.305.md) (`STH_hero_mechanics.305`)
- depth 1: [Congratulations, you look like a scratching post](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.306.md) (`STH_hero_mechanics.306`) <- **this event**
- depth 1: [Vulcan as a...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.307.md) (`STH_hero_mechanics.307`)
- depth 2: [`STH_hero_mechanics.301`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.301.md)

## Flags set by this event

`drtana`, `drtana_spawned`, `drtana_spawned_rejected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
