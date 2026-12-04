# Dr Selar Reporting for Duty

- **Type:** Event
- **ID:** `STH_hero_mechanics.201`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.201](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Dr Selar Reporting for Duty (text key `STH_hero_mechanics.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starfleetTNGEra` ([image](https://www.stnewhorizons.org/pictures/starfleetTNGEra.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

While serving alongside \[recruitment_leader.GetName\] during their expedition Dr Selar has been recognised for her exemplary work as part of \[recruitment_leader.GetName\]'s medical staff. Earning the opportunity to make her own name amongst the fleet.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"drPulaski"* is set OR Leader flag *"drcrusher"* is set
    - Has trait **On an Expedition**
  - Remember this as target *"recruitment_leader"*

## Options (2)

1. Recruit Dr. Selar.
2. They should remain in their post.

## Option 1 of 2: Recruit Dr. Selar.

Button text key: `STH_hero_mechanics.201.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:VulcanSpecies
  - Name: Selar
  - Gender: Female
  - +75 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Doctor
    - Trait: Art Patron
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"selar"*
    - Hero Recruit Message: **yes**
    - Change Leader Portrait: CharSelar
    - Change Background Job: Medical Intern

### Flags set

`selar`

## Option 2 of 2: They should remain in their post.

Button text key: `STH_hero_mechanics.201.b`

### Effects

- Medium Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md)
- depth 1: [Dr Selar Reporting for Duty](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.201.md) (`STH_hero_mechanics.201`) <- **this event**

## Flags set by this event

`selar`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
