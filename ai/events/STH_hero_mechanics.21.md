# Open Hailing Frequences

- **Type:** Event
- **ID:** `STH_hero_mechanics.21`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.21](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Open Hailing Frequences (text key `STH_hero_mechanics.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_enterprise_snw` ([image](https://www.stnewhorizons.org/pictures/enterprise_snw.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Cadet Uhura was regarded as a bit of a communications prodigy at the academy securing a prestigious position within the fleet. Her recent performances whilst on expedition have earned her the right to be promoted.

## Trigger Conditions

The event can only fire if:

- Has Tng Era Scenario: **no**
- Years passed: more than 109
- Years passed: fewer than 140
- Country flag *"united_federation_of_planets"* is set
- **None of the following:**
  - **For any owned leader where:**
    - Leader flag *"nyotauhura"* is set
- **For any owned leader where:**
  - **Any one of:**
    - Leader flag *"christopherPike"* is set
    - Leader flag *"jamesKirk"* is set
    - Leader flag *"hemmer"* is set
    - Leader flag *"spock"* is set
    - Leader flag *"laanNoonien"* is set
    - Leader flag *"nurseChapel"* is set
    - Leader flag *"una_chin_riley"* is set
  - Has Total Skill: at least 1

## Options (2)

1. Promote Uhura.
2. Remain where she is.

## Option 1 of 2: Promote Uhura.

Button text key: `STH_hero_mechanics.21.a`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Nyota Uhura
  - Gender: Female
  - +22 Set Age
  - +2 Skill
  - Custom Description: Uhura had a distinguished career as a communications officer aboard the USS Enterprise and USS Enterprise-A and was later given command of the USS Leondegrance until her retirement.
  - Randomize Traits: **no**
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Communications Specialist
    - Trait: Meticulous
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"nyotauhura"*
    - Hero Recruit Message: **yes**
    - Change Leader Portrait: CharUhura 1
    - Change Background Job: Communications Officer
    - **Change Leader Birthday:**
      - BIRTHDAY: 2237
- Set country flag *"nyotauhura_spawned"*
- *Log: "Uhura Spawned"*

### Flags set

`nyotauhura`, `nyotauhura_spawned`

## Option 2 of 2: Remain where she is.

Button text key: `STH_hero_mechanics.21.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md)
- depth 1: [Open Hailing Frequences](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.21.md) (`STH_hero_mechanics.21`) <- **this event**

## Flags set by this event

`nyotauhura`, `nyotauhura_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
