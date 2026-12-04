# Keyla Detmer

- **Type:** Event
- **ID:** `STH_hero_mechanics.213`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.213](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.213)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Keyla Detmer (text key `STH_hero_mechanics.213.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ussGlenn` ([image](https://www.stnewhorizons.org/pictures/ussGlenn.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Having earned her pilot's license at age 12, Keyla Detmer soon became one of the fleet's most promising young helm officers.

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- **Any one of:**
  - Years passed: more than 100
  - Years passed: fewer than 123
- **Not:** Country flag *"detmer_spawned"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - **Any one of:**
      - Leader flag *"mirrorlorca"* is set
      - Leader flag *"mburnham"* is set
      - Leader flag *"philippaGeorgiou"* is set
      - Leader flag *"KeylaDetmer"* is set
      - Leader flag *"christopherPike"* is set
      - Leader flag *"saruLeader"* is set
    - Has trait **On an Expedition**
  - Remember this as target *"recruitment_leader"*

## Options (2)

1. Recruit Detmer.
2. They should remain in their post.

## Option 1 of 2: Recruit Detmer.

Button text key: `STH_hero_mechanics.213.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Keyla Detmer
  - Gender: Female
  - +32 Set Age
  - +1 Skill
  - Randomize Traits: **no**
  - Background Ethic: Egalitarian
  - **Traits:**
    - Trait: Squadron Leader
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"KeylaDetmer"*
    - Change Leader Portrait: CharDetmer
    - Hero Recruit Message: **yes**
    - Change Background Job: Test Pilot
    - **Change Leader Birthday:**
      - BIRTHDAY: 2226
- Set country flag *"detmer_spawned"*
- *Log: "Detmer Spawned"*

### Flags set

`detmer_spawned`, `KeylaDetmer`

## Option 2 of 2: They should remain in their post.

Button text key: `STH_hero_mechanics.201.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md)
- depth 1: [Keyla Detmer](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.213.md) (`STH_hero_mechanics.213`) <- **this event**

## Flags set by this event

`detmer_spawned`, `KeylaDetmer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
