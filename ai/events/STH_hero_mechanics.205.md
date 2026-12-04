# Security Officer Keru

- **Type:** Event
- **ID:** `STH_hero_mechanics.205`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.205](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Security Officer Keru (text key `STH_hero_mechanics.205.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_luna_ship` ([image](https://www.stnewhorizons.org/pictures/luna_ship.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Ranul Keru was an unjoined Trill with a reputation for fierce loyalty and unwavering devotion to his crew. This service has gained the notice of his commanding officer \[recruitment_leader.GetName\] and a promotion come the end of the current expedition.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"willriker"* is set OR Leader flag *"deannatroi"* is set OR Leader flag *"christinevale"* is set OR Leader flag *"tuvok"* is set
    - Has trait **On an Expedition**
  - Remember this as target *"recruitment_leader"*

## Options (2)

1. Recruit Keru.
2. They should remain in their post.

## Option 1 of 2: Recruit Keru.

Button text key: `STH_hero_mechanics.205.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:TrillSpecies
  - Name: Ranul Keru
  - Gender: Male
  - +35 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Defender
    - Trait: Security Officer
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"ranulkeru"*
    - Hero Recruit Message: **yes**
    - Change Leader Portrait: CharKeru
- Set country flag *"ranulkeru_spawned"*
- *Log: "Keru Spawned"*

### Flags set

`ranulkeru`, `ranulkeru_spawned`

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
- depth 1: [Security Officer Keru](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.205.md) (`STH_hero_mechanics.205`) <- **this event**

## Flags set by this event

`ranulkeru`, `ranulkeru_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
