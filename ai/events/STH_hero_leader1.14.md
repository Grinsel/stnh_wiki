# STH_hero_leader1.14

- **Type:** Event
- **ID:** `STH_hero_leader1.14`
- **Listed in:** [Events > STH_hero_leader1](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.14](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader1` (faction: generic, category: misc, 16 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_leader_events1.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"denobulan_unity"* is set
- **Any Owned Pop Species:**
  - Species class is **Humanoid**
- Target "denobulanSpecies" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: 1
  - **Not:** Country flag *"trevix_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:DenobulanSpecies
    - Name: Trevix
    - Gender: Female
    - +35 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Adaptable
      - Trait: Expertise: Biology
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"trevix"*
      - Hero Recruit Message: **yes**
  - Set country flag *"trevix_spawned"*
  - *Log: "Trevix Spawned"*
- **If the following is true:**
  - Years passed: 5
  - **Not:** Country flag *"yolen_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:DenobulanSpecies
    - Name: Yolen
    - Gender: Male
    - +55 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Unyielding
      - Trait: Fleet Logistician
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"yolen"*
      - Hero Recruit Message: **yes**
  - Set country flag *"yolen_spawned"*
  - *Log: "Yolen Spawned"*
- **If the following is true:**
  - Years passed: 10
  - **Not:** Country flag *"phlox_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:DenobulanSpecies
    - Name: Phlox
    - Gender: Male
    - +55 Set Age
    - +3 Skill
    - Randomize Traits: **no**
    - Background Ethic: Xenophile
    - Custom Catch Phrase: If you're going to try to embrace new worlds, you must try to embrace new ideas.
    - Custom Description: Phlox was born sometime in the late 21st century on Denobula, in the Denobula Triaxa system becoming a physician circa 2115.
    - **Traits:**
      - Trait: Medical Consultant
      - Trait: Expertise: Biology
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"drphlox"*
      - Hero Recruit Message: **yes**
      - Change Background Job: Head Researcher
      - Change Leader Portrait: CharPhlox
  - Set country flag *"phlox_spawned"*
  - *Log: "Phlox Spawned"*

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader1.14`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.14.md) <- **this event**

## Flags set by this event

`drphlox`, `phlox_spawned`, `trevix`, `trevix_spawned`, `yolen`, `yolen_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
