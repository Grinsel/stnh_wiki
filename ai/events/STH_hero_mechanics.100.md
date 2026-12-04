# STH_hero_mechanics.100

- **Type:** Event
- **ID:** `STH_hero_mechanics.100`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.100](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: more than 10
- **None of these:**
  - Country flag *"united_earth"* is set
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"terran_empire"* is set
  - Country flag *"confederacy_of_earth"* is set
- **FROM:**
  - Leader Class: Scientist OR Is Stnh Commander:
  - **None of these:**
    - **Has Trait Tier1or2or3:**
      - TRAIT: Hero
    - **Has Trait Tier1or2:**
      - TRAIT: Security Officer
    - **Has Trait Tier1or2or3:**
      - TRAIT: Engineer
    - **Has Trait Tier1or2or3:**
      - TRAIT: Order of Bat'leth
    - Has trait **Assimilated**
    - Has trait **Post-traumatic Stress**
    - **Has Trait Tier1or2:**
      - TRAIT: Intelligence Officer
  - Has Total Skill: at least 2

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **98:**
  - **2:**
    - **FROM:**
      - Gain trait: **Hero**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
