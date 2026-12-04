# Getting from there to here

- **Type:** Event
- **ID:** `STH_hero_ship.200`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.200](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** Getting from there to here (text key `STH_hero_ship.200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_enterprise_nx` ([image](https://www.stnewhorizons.org/pictures/enterprise_nx.webp))
- **Source file:** `STH_hero_ship_events.txt`

## Description

With Earth's first Warp V vessel complete and ready to depart on her maiden voyage, it is now time for Starfleet to decide which of Earth's finest should command the ship and make history.

Two outstanding candidates exist Jonathan Archer, son of renowned scientist and key member of the Warp V project, Henry Archer and A.G. Robinson famed test pilot and first human to break the warp 2 barrier.

## Trigger Conditions

The event can only fire if:

- Is Any Starfleet Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Give Technology:**
  - Tech: Getting from here to there
  - Message: **yes**

## Options (2)

1. Promote Jonathan Archer.
2. Promote A.G. Robinson.

## Option 1 of 2: Promote Jonathan Archer.

Button text key: `STH_hero_ship.200.a`

### Effects

- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:HumanSpecies
  - Name: Jonathan Archer
  - Gender: Male
  - +37 Set Age
  - +3 Skill
  - Randomize Traits: **no**
  - Background Ethic: Xenophile
  - Custom Catch Phrase: We're going to stumble, make mistakes... I'm sure more than a few before we find our footing. But we're going to learn from those mistakes. That's what being Human is all about.
  - Custom Description: Son of renowned warp engineer Henry Archer, he took his father's engine and humanity's dreams further than anyone believed possible. Considered by many to be the greatest explorer of the 22nd century.
  - **Traits:**
    - Trait: Roamer
    - Trait: Resilient
    - Trait: Prized Beagle
    - Trait: Elite Admiral
    - Trait: Fleet Captain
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
  - Name: A.G. Robinson
  - Gender: Male
  - +40 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Aggressive
    - Trait: Resilient
  - **Effect:**
    - **Change Leader Birthday:**
      - BIRTHDAY: 2106
    - Recruitable: **yes**
    - Hero Recruit Message: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"ag_robinson"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: AG Robinson
    - Change Background Job: Test Pilot
- Trigger event [STH_hero_ship.201](https://www.stnewhorizons.org/ai/events/STH_hero_ship.201.md) after 10 days

### Triggers events

- [`STH_hero_ship.201`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.201.md)

### Flags set

`ag_robinson`, `fixPortrait`, `jonathanArcher`, `sthero`

## Option 2 of 2: Promote A.G. Robinson.

Button text key: `STH_hero_ship.200.b`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: A.G. Robinson
  - Gender: Male
  - +40 Set Age
  - +3 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Roamer
    - Trait: Scout
    - Trait: Elite Admiral
    - Trait: Fleet Captain
  - **Effect:**
    - Recruitable: **yes**
    - Hero Recruit Message: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"ag_robinson"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: AG Robinson
    - Change Background Job: Test Pilot
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Jonathan Archer
  - Gender: Male
  - +37 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Xenophile
  - Custom Catch Phrase: We're going to stumble, make mistakes... I'm sure more than a few before we find our footing. But we're going to learn from those mistakes. That's what being Human is all about.
  - Custom Description: Son of renowned warp engineer Henry Archer, he took his father's engine and humanity's dreams further than anyone believed possible. Considered by many to be the greatest explorer of the 22nd century.
  - **Traits:**
    - Trait: Logician
    - Trait: Adaptable
    - Trait: Prized Beagle
  - **Effect:**
    - Recruitable: **yes**
    - Hero Recruit Message: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"jonathanArcher"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Jon Archer
    - Change Background Job: Test Pilot
- Trigger event [STH_hero_ship.202](https://www.stnewhorizons.org/ai/events/STH_hero_ship.202.md) after 10 days

### Triggers events

- [`STH_hero_ship.202`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.202.md)

### Flags set

`ag_robinson`, `fixPortrait`, `jonathanArcher`, `sthero`

## Triggered By (1)

Events that fire this event:

- [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.51.md) (`STH_hero_ship.51`) - via option 3 "Accelerate the project."

## Triggers (2)

Events this event fires:

- [`STH_hero_ship.201`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.201.md) - from option 1
- [`STH_hero_ship.202`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.202.md) - from option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_hero_ship.49`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.49.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.49`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.49.md)
- depth 1: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.50.md) (`STH_hero_ship.50`)
- depth 2: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.51.md) (`STH_hero_ship.51`)
- depth 3: [Getting from there to here](https://www.stnewhorizons.org/ai/events/STH_hero_ship.200.md) (`STH_hero_ship.200`) <- **this event**
- depth 3: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.52.md) (`STH_hero_ship.52`)
- depth 4: [`STH_hero_ship.201`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.201.md)
- depth 4: [`STH_hero_ship.202`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.202.md)

## Flags set by this event

`ag_robinson`, `fixPortrait`, `jonathanArcher`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
