# Watch out Suder's About

- **Type:** Event
- **ID:** `STH_hero_mechanics.204`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.204](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.204)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Watch out Suder's About (text key `STH_hero_mechanics.204.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_voyagerWarp` ([image](https://www.stnewhorizons.org/pictures/voyagerWarp.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Lon Suder has undergone an extreme journey whilst aboard the USS Voyager, but through hard work and mentoring from \[recruitment_leader.GetName\] during their current mission on the far reaches of \[Root.GetName\] space they are ready to play a larger part in fleet operations.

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

1. Recruit Suder.
2. They should remain in their post.

## Option 1 of 2: Recruit Suder.

Button text key: `STH_hero_mechanics.204.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:BetazoidSpecies
  - Name: Lon Suder
  - Gender: Male
  - +40 Set Age
  - +1 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Engineer
    - Trait: Post-traumatic Stress
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"lon_suder"*
    - Set leader flag *"stengineer"*
    - Hero Recruit Message: **yes**
    - Change Background Job: Engineer Officer
- Set country flag *"suder_spawned"*
- *Log: "Suder Spawned"*

### Flags set

`lon_suder`, `stengineer`, `suder_spawned`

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
- depth 1: [Watch out Suder's About](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.204.md) (`STH_hero_mechanics.204`) <- **this event**

## Flags set by this event

`lon_suder`, `stengineer`, `suder_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
