# Commander Adreek-Hu

- **Type:** Event
- **ID:** `STH_hero_mechanics.25`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.25](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Commander Adreek-Hu (text key `STH_hero_mechanics.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_protostar` ([image](https://www.stnewhorizons.org/pictures/protostar.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Commander Adreek-Hu was an 24th century Aurelian Starfleet command division officer who served as first officer aboard the USS Protostar.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 225
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 75
- Country flag *"united_federation_of_planets"* is set
- **None of the following:**
  - **For any owned leader where:**
    - Leader flag *"adreek_hu"* is set
- **For any owned leader where:**
  - Leader flag *"chakotay"* is set OR Leader flag *"kathrynJaneway"* is set OR Leader flag *"tysess"* is set

## Options (2)

1. Recruit Adreek-Hu.
2. Remain in serving with Pike.

## Option 1 of 2: Recruit Adreek-Hu.

Button text key: `STH_hero_mechanics.25.a`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:AurelianSpecies
  - Name: Adreek-Hu
  - Gender: Male
  - +35 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Planet: Event Target:AurelianPlanet
  - **Traits:**
    - Trait: Gale-Speed
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"adreek_hu"*
    - Hero Recruit Message: **yes**
    - Change Background Job: Starfleet Commander
    - **Change Leader Birthday:**
      - BIRTHDAY: 2351

### Flags set

`adreek_hu`

## Option 2 of 2: Remain in serving with Pike.

Button text key: `STH_hero_mechanics.20.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md)
- depth 1: [Commander Adreek-Hu](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.25.md) (`STH_hero_mechanics.25`) <- **this event**

## Flags set by this event

`adreek_hu`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
