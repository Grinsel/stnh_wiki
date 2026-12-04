# Shut up Wesley!

- **Type:** Event
- **ID:** `STH_hero_mechanics.210`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.210](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.210)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Shut up Wesley! (text key `STH_hero_mechanics.210.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetTNGEra` ([image](https://www.stnewhorizons.org/pictures/starfleetTNGEra.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Marked from a young age as a potential genius, Wesley Crusher served as a provisional ensign onboard the Federation's flagship even before attending the academy, Now is his chance to shine on the galactic stage.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"wesleycrusher_spawned"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 215
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 64

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"jeanlucPicard"* is set OR Leader flag *"androidData"* is set OR Leader flag *"worfLeader"* is set
    - Has trait **On an Expedition**
  - Remember this as target *"recruitment_leader"*

## Options (2)

1. Recruit Wesley Crusher.
2. They should remain in their post.

## Option 1 of 2: Recruit Wesley Crusher.

Button text key: `STH_hero_mechanics.210.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Wesley Crusher
  - Gender: Male
  - +17 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Custom Description: Son of Dr. Crusher and Jack Crusher, Wesley was always destined for great things and a future amongst the stars.
  - Background Ethic: Pacifist
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Wizkid
    - Trait: Squadron Leader
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"wesleycrusher"*
    - Change Leader Portrait: Wesley Crusher
    - Hero Recruit Message: **yes**
    - Change Background Job: Starfleet Recruit
    - Set leader flag *"stnh_hero_leader"*
    - **If the following is true:**
      - Has Tng Era Scenario: **no**
    - **Then do:**
      - **Change Leader Birthday:**
        - BIRTHDAY: 2348
    - **If the following is true:**
      - Has Tng Era Scenario: **yes**
    - **Then do:**
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2348
- Set country flag *"wesleycrusher_spawned"*
- *Log: "Wesley Spawned"*

### Flags set

`stnh_hero_leader`, `wesleycrusher`, `wesleycrusher_spawned`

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
- depth 1: [Shut up Wesley!](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.210.md) (`STH_hero_mechanics.210`) <- **this event**

## Flags set by this event

`stnh_hero_leader`, `wesleycrusher`, `wesleycrusher_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
