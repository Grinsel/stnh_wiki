# Ellen Landry

- **Type:** Event
- **ID:** `STH_hero_mechanics.24`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.24](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Ellen Landry (text key `STH_hero_mechanics.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ussGlenn` ([image](https://www.stnewhorizons.org/pictures/ussGlenn.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

This is the USS Discovery. My name's Commander Landry. I'm Chief of Security here. I see we're unloading all kinds of garbage today. Even Starfleet's first mutineer. On me.

## Trigger Conditions

The event can only fire if:

- Has Tng Era Scenario: **no**
- Years passed: more than 98
- Years passed: fewer than 140
- Country flag *"united_federation_of_planets"* is set
- **None of the following:**
  - **For any owned leader where:**
    - Leader flag *"landrey"* is set

## Options (2)

1. Recruit Ellen Landry.
2. Remain where she is.

## Option 1 of 2: Recruit Ellen Landry.

Button text key: `STH_hero_mechanics.24.a`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Ellen Landry
  - Gender: Female
  - +19 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Security Officer
    - Trait: Eager
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"landrey"*
    - Hero Recruit Message: **yes**
    - Change Leader Portrait: Ellen Landry
    - **Change Leader Birthday:**
      - BIRTHDAY: 2221
- Set country flag *"landrey_spawned"*
- *Log: "Ellen Landry Spawned"*

### Flags set

`landrey`, `landrey_spawned`

## Option 2 of 2: Remain where she is.

Button text key: `STH_hero_mechanics.21.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md)
- depth 1: [Ellen Landry](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.24.md) (`STH_hero_mechanics.24`) <- **this event**

## Flags set by this event

`landrey`, `landrey_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
