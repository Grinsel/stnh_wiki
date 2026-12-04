# Number One

- **Type:** Event
- **ID:** `STH_hero_mechanics.20`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.20](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Number One (text key `STH_hero_mechanics.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_enterprise_snw` ([image](https://www.stnewhorizons.org/pictures/enterprise_snw.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

For many years the loyal 'Number One' of Christopher Pike has served her Captain with dedication and loyalty.

Following a recommendation from Pike a new command awaits Commander Una Chin-Riley and a chance to step into the captain's chair.

## Trigger Conditions

The event can only fire if:

- Has Tng Era Scenario: **no**
- Years passed: more than 90
- Years passed: fewer than 130
- Country flag *"united_federation_of_planets"* is set
- **None of the following:**
  - **For any owned leader where:**
    - Leader flag *"una_chin_riley"* is set
- **For any owned leader where:**
  - Leader flag *"christopherPike"* is set OR Leader flag *"april"* is set

## Options (2)

1. Time to step out of the shadows.
2. Remain in serving with Pike.

## Option 1 of 2: Time to step out of the shadows.

Button text key: `STH_hero_mechanics.20.a`

### Effects

- **If the following is true:**
  - Target "illyrianSpecies" exists
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:IllyrianSpecies
    - Name: Una Chin-Riley
    - Gender: Female
    - +35 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - Custom Description: Una Chin-Riley, commonly known professionally as Number One, served Starfleet, whilst hiding being an Illyrian. Her genetic enhancements on reinforced her abilities as an outstanding first officer.
    - Background Planet: Event Target:IllyriaPlanet
    - **Traits:**
      - Trait: Fleet Logistician
      - Trait: Genetically Augmented
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"una_chin_riley"*
      - Hero Recruit Message: **yes**
      - Change Leader Portrait: Una Chin-Riley
      - Change Background Job: Starfleet Commander
      - **Change Leader Birthday:**
        - BIRTHDAY: 2224
- **Otherwise:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HumanSpecies
    - Name: Una Chin-Riley
    - Gender: Female
    - +35 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - Custom Description: Una Chin-Riley, commonly known professionally as Number One, served Starfleet, whilst hiding being an Illyrian. Her genetic enhancements on reinforced her abilities as an outstanding first officer.
    - Background Planet: Event Target:IllyriaPlanet
    - **Traits:**
      - Trait: Fleet Logistician
      - Trait: Genetically Augmented
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"una_chin_riley"*
      - Hero Recruit Message: **yes**
      - Change Leader Portrait: Una Chin-Riley
      - Change Background Job: Starfleet Commander
      - **Change Leader Birthday:**
        - BIRTHDAY: 2224

### Flags set

`una_chin_riley`

## Option 2 of 2: Remain in serving with Pike.

Button text key: `STH_hero_mechanics.20.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md)
- depth 1: [Number One](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.20.md) (`STH_hero_mechanics.20`) <- **this event**

## Flags set by this event

`una_chin_riley`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
