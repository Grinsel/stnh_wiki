# Engineer Vorik

- **Type:** Event
- **ID:** `STH_hero_mechanics.203`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.203](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.203)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Engineer Vorik (text key `STH_hero_mechanics.203.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_voyagerWarp` ([image](https://www.stnewhorizons.org/pictures/voyagerWarp.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Having served aboard the USS Voyager and learning his trade in the Delta Quadrant, Lt. Vorik has once again served with distinction on \[recruitment_leader.GetName\]'s current deep space mission, earning himself a deserved promotion.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - **Any one of:**
      - Leader flag *"tomparis"* is set
      - Leader flag *"tuvok"* is set
      - Leader flag *"kathrynJaneway"* is set
      - Leader flag *"btorres"* is set
      - Leader flag *"chakotay"* is set
      - Leader flag *"harrykim"* is set
    - Has trait **On an Expedition**
  - Remember this as target *"recruitment_leader"*

## Options (2)

1. Recruit Vorik.
2. They should remain in their post.

## Option 1 of 2: Recruit Vorik.

Button text key: `STH_hero_mechanics.203.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:VulcanSpecies
  - Name: Vorik
  - Gender: Male
  - +80 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Expertise: Computing
    - Trait: Art Patron
    - Trait: Engineer
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"vorik"*
    - Set leader flag *"stengineer"*
    - Hero Recruit Message: **yes**
    - Change Background Job: Engineer Officer
- Set country flag *"vorik_spawned"*
- *Log: "Vorik Spawned"*

### Flags set

`stengineer`, `vorik`, `vorik_spawned`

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
- depth 1: [Engineer Vorik](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.203.md) (`STH_hero_mechanics.203`) <- **this event**

## Flags set by this event

`stengineer`, `vorik`, `vorik_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
