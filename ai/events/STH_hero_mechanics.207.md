# Dr Xin in the House

- **Type:** Event
- **ID:** `STH_hero_mechanics.207`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.207](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.207)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Dr Xin in the House (text key `STH_hero_mechanics.207.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_luna_ship` ([image](https://www.stnewhorizons.org/pictures/luna_ship.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Xin Ra-Havreii was responsible for the design of the Luna Class Warp Core before a number of setbacks pushed him back into a Chief Engineer's role, but under the command of \[recruitment_leader.GetName\] Xin is ready to once again make a name for himself in Starfleet.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"willriker"* is set OR Leader flag *"deannatroi"* is set OR Leader flag *"christinevale"* is set OR Leader flag *"tuvok"* is set
    - Has trait **On an Expedition**
  - Remember this as target *"recruitment_leader"*

## Options (2)

1. Recruit Xin Ra-Havreii.
2. They should remain in their post.

## Option 1 of 2: Recruit Xin Ra-Havreii.

Button text key: `STH_hero_mechanics.207.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:EfrosianSpecies
  - Name: Xin Ra-Havreii
  - Gender: Male
  - +36 Set Age
  - +2 Skill
  - Background Planet: Event Target:EfrosPlanet
  - **Traits:**
    - Trait: Miracle Worker
    - Trait: Spark of Genius
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"Ra-Havreii"*
    - Set leader flag *"stengineer"*
    - Hero Recruit Message: **yes**
- Set country flag *"Havreii_spawned"*
- *Log: "Xin Spawned"*

### Flags set

`Havreii_spawned`, `Ra-Havreii`, `stengineer`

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
- depth 1: [Dr Xin in the House](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.207.md) (`STH_hero_mechanics.207`) <- **this event**

## Flags set by this event

`Havreii_spawned`, `Ra-Havreii`, `stengineer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
