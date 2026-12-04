# The Future of Ensign Ro

- **Type:** Event
- **ID:** `STH_hero_mechanics.163`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.163](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.163)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** The Future of Ensign Ro (text key `STH_hero_mechanics.163.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationFlag` ([image](https://www.stnewhorizons.org/pictures/federationFlag.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Following the conclusion of the mission, Starfleet are after a recommendation on what they should do with Ro Laren, many in Starfleet would prefer that she is ushered out of the service, but she clearly has a method of getting things done.

## Options (2)

1. Recruit Ro Laren.
2. Her time in Starfleet is over.

## Option 1 of 2: Recruit Ro Laren.

Button text key: `STH_hero_mechanics.163.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:BajoranSpecies
  - Name: Ro Laren
  - Gender: Female
  - +26 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Custom Description: A survivor of the Cardassian occupation of Bajor, Ro had a tumultuous career within Starfleet.
  - **Traits:**
    - Trait: Aggressive
    - Trait: Squadron Leader
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"rolaren"*
    - Change Leader Portrait: Ro Laren
    - Generic Hero Recruit Message: **yes**
    - Change Background Job: Freedom Fighter
    - Set leader flag *"stnh_hero_leader"*

### Flags set

`rolaren`, `stnh_hero_leader`

## Option 2 of 2: Her time in Starfleet is over.

Button text key: `STH_hero_mechanics.163.b`

### Effects

- Huge Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.162.md) (`STH_hero_mechanics.162`) - via option 1 "We understand.", option 2 "If you say so Cardassian."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`)
- depth 1: [Dead End...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.158.md) (`STH_hero_mechanics.158`)
- depth 1: [Meeting with Orta](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.160.md) (`STH_hero_mechanics.160`)
- depth 2: [Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.161.md) (`STH_hero_mechanics.161`)
- depth 2: [Report from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.164.md) (`STH_hero_mechanics.164`)
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.162.md) (`STH_hero_mechanics.162`)
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.165.md) (`STH_hero_mechanics.165`)
- depth 4: [The Future of Ensign Ro](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.163.md) (`STH_hero_mechanics.163`) <- **this event**

## Flags set by this event

`rolaren`, `stnh_hero_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
