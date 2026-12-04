# Blazing from here to there

- **Type:** Event
- **ID:** `STH_hero_ship.203`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.203](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.203)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** Blazing from here to there (text key `STH_hero_ship.203.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `STH_GFX_terran_nx_construction` ([image](https://www.stnewhorizons.org/pictures/terran_nx_construction.webp))
- **Source file:** `STH_hero_ship_events.txt`

## Description

With the World Razer now proudly orbiting Earth, it is time to select a commander who will be the Human race's figurehead as it asserts its dominance.

Two outstanding candidates exist Jon Archer, the brilliant son of the feared and famous scientist Henry Archer and Duvall whose steadfast belief in 'humans first' pushed him to the top of his field.

## Options (2)

1. Promote Jonathan Archer.
2. Promote Duvall.

## Option 1 of 2: Promote Jonathan Archer.

Button text key: `STH_hero_ship.200.a`

### Effects

- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:HumanSpecies
  - Name: Jonny Archer
  - Gender: Male
  - +37 Set Age
  - +3 Skill
  - Randomize Traits: **no**
  - Background Ethic: Xenophobe
  - Custom Catch Phrase: We're going to stumble, make mistakes... I'm sure more than a few before we find our footing. But we're going to learn from those mistakes. That's what being Human is all about.
  - **Traits:**
    - Trait: Ruthless
    - Trait: Vicious Rottweiler
    - Trait: Elite Admiral
  - **Effect:**
    - Recruitable: **yes**
    - Hero Recruit Message: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"jonathanArcher"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Jon Archer
    - Change Background Job: Test Pilot
    - **Change Leader Birthday:**
      - BIRTHDAY: 2112
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Jason Duvall
  - Gender: Male
  - +35 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Fanatic Authoritarian
  - **Traits:**
    - Trait: Aggressive
    - Trait: Bloodthirsty
  - **Effect:**
    - Recruitable: **yes**
    - Hero Recruit Message: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"ag_robinson"*
    - Set leader flag *"sthero"*
    - Change Background Job: Test Pilot

### Flags set

`ag_robinson`, `fixPortrait`, `jonathanArcher`, `sthero`

## Option 2 of 2: Promote Duvall.

Button text key: `STH_hero_ship.203.b`

### Effects

- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:HumanSpecies
  - Name: Jason Duvall
  - Gender: Male
  - +35 Set Age
  - +3 Skill
  - Randomize Traits: **no**
  - Background Ethic: Fanatic Authoritarian
  - **Traits:**
    - Trait: Roamer
    - Trait: Duplicitous
    - Trait: Elite Admiral
  - **Effect:**
    - Recruitable: **yes**
    - Hero Recruit Message: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"ag_robinson"*
    - Set leader flag *"sthero"*
    - Change Background Job: Test Pilot
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Jonny Archer
  - Gender: Male
  - +37 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Xenophobe
  - Custom Catch Phrase: We're going to stumble, make mistakes... I'm sure more than a few before we find our footing. But we're going to learn from those mistakes. That's what being Human is all about.
  - **Traits:**
    - Trait: Ruthless
    - Trait: Vicious Rottweiler
  - **Effect:**
    - Recruitable: **yes**
    - Hero Recruit Message: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"jonathanArcher"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Jon Archer
    - Change Background Job: Test Pilot

### Flags set

`ag_robinson`, `fixPortrait`, `jonathanArcher`, `sthero`

## Flags set by this event

`ag_robinson`, `fixPortrait`, `jonathanArcher`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
