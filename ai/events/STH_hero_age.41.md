# La'an Noonien-Singh

- **Type:** Event
- **ID:** `STH_hero_age.41`
- **Listed in:** [Events > STH_hero_age](https://www.stnewhorizons.org/ai/events/groups/sth-hero-age.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.41](https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_age` (faction: generic, category: misc, 38 events)
- **Title:** La'an Noonien-Singh (text key `STH_hero_age.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_enterprise_snw` ([image](https://www.stnewhorizons.org/pictures/enterprise_snw.webp))
- **Source file:** `STH_hero_leader_age_mechanics.txt`

## Description

Following her rescue from her transport ship as a young girl, the young La'an Noonien-Singh was determined to repay Starfleet by joining the fleet and serving alongside Starfleet's finest.

Is there a position within the fleet for Cadet Noonien-Singh?

## Trigger Conditions

The event can only fire if:

- Is Any Starfleet Empire: **yes**

## Options (2)

1. Promote the Cadet.
2. Remain amongst the rank and file.

## Option 1 of 2: Promote the Cadet.

Button text key: `STH_hero_age.41.a`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: La'An Noonien-Singh
  - Gender: Female
  - +23 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Custom Description: La'an Noonien-Singh was born December 8, 2228 on Alpha I. La'an and her family were descendants of Khan Noonien Singh.
  - **Traits:**
    - Trait: Invader
    - Trait: Genetically Augmented
    - Trait: Security Chief
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"laanNoonien"*
    - Change Leader Portrait: Laan Noonien Singh
    - Hero Recruit Message: **yes**
    - Change Background Job: Chief Tactical Officer

### Flags set

`fixPortrait`, `laanNoonien`

## Option 2 of 2: Remain amongst the rank and file.

Button text key: `STH_hero_age.41.b`

### Effects

- Medium Fixed Unity Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Pirate raiders defeated in battle](https://www.stnewhorizons.org/ai/events/STH_pirate.6.md) (`STH_pirate.6`) - via option 3 "Ensure the survivors are treated with care."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Pirate raiders defeated in battle](https://www.stnewhorizons.org/ai/events/STH_pirate.6.md) (`STH_pirate.6`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Pirate raiders defeated in battle](https://www.stnewhorizons.org/ai/events/STH_pirate.6.md) (`STH_pirate.6`)
- depth 1: [La'an Noonien-Singh](https://www.stnewhorizons.org/ai/events/STH_hero_age.41.md) (`STH_hero_age.41`) <- **this event**

## Flags set by this event

`fixPortrait`, `laanNoonien`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
