# Commander Tysess

- **Type:** Event
- **ID:** `STH_hero_mechanics.26`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.26](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Commander Tysess (text key `STH_hero_mechanics.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_dauntless_class` ([image](https://www.stnewhorizons.org/pictures/dauntless_class.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Commander Tysess was a male Andorian command division officer who served as the first officer of the USS Dauntless and the USS Voyager-A under Vice Admiral Kathryn Janeway in the late 24th century. He was on the bridge in 2384 when the Dauntless's sensors detected a third proto-warp signature originating from the USS Protostar.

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
    - Leader flag *"tysess"* is set
- **For any owned leader where:**
  - Leader flag *"chakotay"* is set OR Leader flag *"kathrynJaneway"* is set OR Leader flag *"adreek_hu"* is set

## Options (2)

1. Recruit Tysess.
2. Remain in serving with Pike.

## Option 1 of 2: Recruit Tysess.

Button text key: `STH_hero_mechanics.26.a`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:AndorianSpecies
  - Name: Daveed Th'Tysess
  - Gender: Male
  - +35 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Planet: Event Target:AndoriaPlanet
  - **Traits:**
    - Trait: Careful
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"tysess"*
    - Hero Recruit Message: **yes**
    - Change Background Job: Starfleet Commander
    - **Change Leader Birthday:**
      - BIRTHDAY: 2348

### Flags set

`tysess`

## Option 2 of 2: Remain in serving with Pike.

Button text key: `STH_hero_mechanics.20.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md)
- depth 1: [Commander Tysess](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.26.md) (`STH_hero_mechanics.26`) <- **this event**

## Flags set by this event

`tysess`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
