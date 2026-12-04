# Nurse Chapel I presume?

- **Type:** Event
- **ID:** `STH_hero_age.44`
- **Listed in:** [Events > STH_hero_age](https://www.stnewhorizons.org/ai/events/groups/sth-hero-age.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.44](https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.44)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_age` (faction: generic, category: misc, 38 events)
- **Title:** Nurse Chapel I presume? (text key `STH_hero_age.44.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_enterprise_snw` ([image](https://www.stnewhorizons.org/pictures/enterprise_snw.webp))
- **Source file:** `STH_hero_leader_age_mechanics.txt`

## Description

Having served with distinction during the expedition alongside their commanding officer \[From.GetName\], Nurse Chapel has excelled in her duties and has been recommended for a promotion form \[From.GetName\].

## Trigger Conditions

The event can only fire if:

- Years passed: more than 110
- Years passed: fewer than 140
- Is United Or UFP Earth: **yes**
- **Not:** Country flag *"enterprise_leader_cooldown"* is set
- **For any owned leader where:**
  - **Any one of:**
    - Leader flag *"christopherPike"* is set
    - Leader flag *"jamesKirk"* is set
    - Leader flag *"drMbenga"* is set
    - Leader flag *"drmccoy"* is set
    - Leader flag *"spock"* is set
    - Leader flag *"mirror_spock"* is set
    - Leader flag *"ericaOrtegas"* is set
  - Has Total Skill: at least 3

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"enterprise_leader_cooldown"* (90 days)

## Options (2)

1. Promote Nurse Chapel.
2. Ask Chapel to remain on the ship.

## Option 1 of 2: Promote Nurse Chapel.

Button text key: `STH_hero_age.44.a`

### Effects

- Medium Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Christine Chapel
  - Gender: Female
  - +24 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Custom Description: Christine Chapel was a Human Starfleet officer who lived during the 23rd century. She served in the medical department having transferred from the Stanford Morehouse Epigenetic Project.
  - Background Ethic: Pacifist
  - **Traits:**
    - Trait: Nurse
    - Trait: Carefree
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Change Background Job: Medical Intern
    - Set leader flag *"nurseChapel"*
    - Change Leader Portrait: Nurse Chapel
    - Hero Recruit Message: **yes**
    - **Change Leader Birthday:**
      - BIRTHDAY: 2234

### Flags set

`fixPortrait`, `nurseChapel`

## Option 2 of 2: Ask Chapel to remain on the ship.

Button text key: `STH_hero_age.44.b`

### Effects

- **The source:**
  - +300 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md)
- depth 1: [Nurse Chapel I presume?](https://www.stnewhorizons.org/ai/events/STH_hero_age.44.md) (`STH_hero_age.44`) <- **this event**

## Flags set by this event

`enterprise_leader_cooldown`, `fixPortrait`, `nurseChapel`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
