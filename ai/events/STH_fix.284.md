# STH_fix.284

- **Type:** Event
- **ID:** `STH_fix.284`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.284](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.284)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Trigger Conditions

The event can only fire if:

- Is Any Starfleet Empire: **yes**
- Target "vulcanSpecies" exists
- Target "vulcanPlanet" exists
- **None of the following:**
  - **For any owned leader where:**
    - Leader flag *"spock"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:VulcanSpecies
  - Name: Spock
  - Gender: Male
  - +20 Set Age
  - +5 Skill
  - Randomize Traits: **no**
  - Background Ethic: Pacifist
  - Custom Description: Born in ShiKahr, Vulcan Spock became one of the most distinguished and respected figures in the history of the United Federation of Planets.
  - Custom Catch Phrase: Born in ShiKahr, Vulcan Spock became one of the most distinguished and respected figures in the history of the United Federation of Planets.
  - Background Planet: Event Target:VulcanPlanet
  - **Traits:**
    - Trait: Meticulous
    - Trait: Spark of Genius
    - Trait: Hero
    - Trait: Spock, son of Sarek
  - **Effect:**
    - Change Leader Portrait: CharSpock 01
    - Change Background Job: Chief Science Officer
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"spock"*
    - Hero Recruit Message: **yes**
    - Set leader flag *"sthero1"*
    - Set leader flag *"stnh_hero_leader"*
    - Set leader flag *"scientist"*
    - **Change Leader Birthday:**
      - BIRTHDAY: 2230
    - Remember this as target *"spock"*
- **If the following is true:**
  - **Not:** Target "humanVulcanSpecies" exists
- **Then do:**
  - **Random Pool Leader:**
    - **Where:**
      - Leader flag *"spock"* is set
    - Change Species: Event Target:VulcanSpecies
    - Change Leader Portrait: CharSpock 01
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"spock"* is set
    - Change Species: Event Target:VulcanSpecies
    - Change Leader Portrait: CharSpock 01
- Set country flag *"spock_spawned"*
- *Log: "STH_fix.284: recreated Spock at level 5"*

## Flags set by this event

`fixPortrait`, `scientist`, `spock`, `spock_spawned`, `sthero1`, `stnh_hero_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
