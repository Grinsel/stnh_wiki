# Doctor Pollard

- **Type:** Event
- **ID:** `STH_hero_mechanics.23`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.23](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Doctor Pollard (text key `STH_hero_mechanics.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ussGlenn` ([image](https://www.stnewhorizons.org/pictures/ussGlenn.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Doctor Tracy Pollard was a female Human Starfleet officer in the 23rd century and later in the 32nd century. She was assigned to the USS Discovery in the 2250s as a physician.

## Trigger Conditions

The event can only fire if:

- Has Tng Era Scenario: **no**
- Years passed: more than 99
- Years passed: fewer than 140
- Country flag *"united_federation_of_planets"* is set
- **None of the following:**
  - **For any owned leader where:**
    - Leader flag *"DrPollard"* is set

## Options (2)

1. Recruit Dr Pollard.
2. Remain where she is.

## Option 1 of 2: Recruit Dr Pollard.

Button text key: `STH_hero_mechanics.23.a`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Tracy Pollard
  - Gender: Female
  - +28 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Intellectual
    - Trait: Medical Consultant
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"DrPollard"*
    - Hero Recruit Message: **yes**
    - Change Leader Portrait: Dr Pollard
    - **Change Leader Birthday:**
      - BIRTHDAY: 2219
- Set country flag *"pollard_spawned"*
- *Log: "Tracy Pollard Spawned"*

### Flags set

`DrPollard`, `pollard_spawned`

## Option 2 of 2: Remain where she is.

Button text key: `STH_hero_mechanics.21.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md)
- depth 1: [Doctor Pollard](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.23.md) (`STH_hero_mechanics.23`) <- **this event**

## Flags set by this event

`DrPollard`, `pollard_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
