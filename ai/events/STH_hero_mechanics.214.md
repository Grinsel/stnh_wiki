# Joann 'Owo' Owosekun

- **Type:** Event
- **ID:** `STH_hero_mechanics.214`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.214](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.214)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Joann 'Owo' Owosekun (text key `STH_hero_mechanics.214.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ussGlenn` ([image](https://www.stnewhorizons.org/pictures/ussGlenn.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Lieutenant Commander Joann Owosekun, nicknamed 'Owo', was a female Human Starfleet officer who served during the mid-23rd century and the late 32nd century. Owosekun was raised in a Luddite collective on Earth and at the age of 15 she watched her best friend die without being able to help, which drove her decision to join Starfleet.

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- **Any one of:**
  - Years passed: more than 100
  - Years passed: fewer than 123
- **Not:** Country flag *"owo_spawned"* is set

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

1. Welcome to the team Owo.
2. They should remain in their post.

## Option 1 of 2: Welcome to the team Owo.

Button text key: `STH_hero_mechanics.214.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 100

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Joann Owosekun
  - Gender: Female
  - +32 Set Age
  - +1 Skill
  - Randomize Traits: **no**
  - Background Ethic: Egalitarian
  - **Traits:**
    - Trait: Engineer
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"JoannOwosekun"*
    - Change Leader Portrait: CharOwo
    - Hero Recruit Message: **yes**
    - **Change Leader Birthday:**
      - BIRTHDAY: 2223
- Set country flag *"owo_spawned"*
- *Log: "Owosekun Spawned"*

### Flags set

`JoannOwosekun`, `owo_spawned`

## Option 2 of 2: They should remain in their post.

Button text key: `STH_hero_mechanics.201.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md)
- depth 1: [Joann 'Owo' Owosekun](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.214.md) (`STH_hero_mechanics.214`) <- **this event**

## Flags set by this event

`JoannOwosekun`, `owo_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
