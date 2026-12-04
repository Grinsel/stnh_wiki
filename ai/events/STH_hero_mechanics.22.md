# So you've met my Brother?

- **Type:** Event
- **ID:** `STH_hero_mechanics.22`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.22](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** So you've met my Brother? (text key `STH_hero_mechanics.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_enterprise_snw` ([image](https://www.stnewhorizons.org/pictures/enterprise_snw.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

George Samuel Kirk, Jr. was born the son of George and Winona Kirk in Riverside, Iowa on Earth. He is the brother of famed Starfleet Captain James T. Kirk; who believes he alone calls his brother by the nickname 'Sam'.

## Trigger Conditions

The event can only fire if:

- Has Tng Era Scenario: **no**
- Years passed: more than 103
- Years passed: fewer than 140
- Country flag *"united_federation_of_planets"* is set
- **None of the following:**
  - **For any owned leader where:**
    - Leader flag *"georgeSKirk"* is set
- **For any owned leader where:**
  - Leader flag *"christopherPike"* is set OR Leader flag *"jamesKirk"* is set OR Leader flag *"hemmer"* is set OR Leader flag *"spock"* is set OR Leader flag *"nurseChapel"* is set

## Options (2)

1. Recruit Sam Kirk.
2. Remain where she is.

## Option 1 of 2: Recruit Sam Kirk.

Button text key: `STH_hero_mechanics.22.a`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: George S Kirk
  - Gender: Male
  - +25 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Meticulous
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"georgeSKirk"*
    - Hero Recruit Message: **yes**
    - Change Leader Portrait: CharSKirk
    - **Change Leader Birthday:**
      - BIRTHDAY: 2231
- Set country flag *"samkirk_spawned"*
- *Log: "Sam Kirk Spawned"*

### Flags set

`fixPortrait`, `georgeSKirk`, `samkirk_spawned`

## Option 2 of 2: Remain where she is.

Button text key: `STH_hero_mechanics.21.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md)
- depth 1: [So you've met my Brother?](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.22.md) (`STH_hero_mechanics.22`) <- **this event**

## Flags set by this event

`fixPortrait`, `georgeSKirk`, `samkirk_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
