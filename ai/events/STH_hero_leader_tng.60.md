# STH_hero_leader_tng.60

- **Type:** Event
- **ID:** `STH_hero_leader_tng.60`
- **Listed in:** [Events > STH_hero_leader_tng](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng&selectedEvent=STH_hero_leader_tng.60](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng&selectedEvent=STH_hero_leader_tng.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader_tng` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_scenario_hero_leader_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"orion_free_states"* is set
- Target "orionSpecies" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: 30
  - Country flag *"orion_free_states"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "kobliadSpecies" exists
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:KobliadSpecies
    - Name: Flith
    - Gender: Male
    - +22 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Trickster
      - Trait: Syndicate Associate
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"syndicate_flith"*
      - Hero Recruit Message: **yes**
- **If the following is true:**
  - Years passed: 42
  - Country flag *"orion_free_states"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "kobliadSpecies" exists
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:KobliadSpecies
    - Name: Raimus
    - Gender: Male
    - +22 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Corrupt
      - Trait: Syndicate Associate
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"syndicate_raimus"*
      - Hero Recruit Message: **yes**
- **If the following is true:**
  - Years passed: 45
  - Country flag *"orion_free_states"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "orionSpecies" exists
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:OrionSpecies
    - Name: B'Rt Tendi
    - Gender: Male
    - +24 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Crime Family
      - Trait: Syndicate Associate
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"brttendi"*
      - Hero Recruit Message: **yes**
      - Set leader flag *"crime_family_known"*
- **If the following is true:**
  - Years passed: 50
  - Country flag *"orion_free_states"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "orionSpecies" exists
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:OrionSpecies
    - Name: Shona Tendi
    - Gender: Female
    - +22 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Crime Family
      - Trait: Syndicate Associate
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"shonatendi"*
      - Hero Recruit Message: **yes**
      - Set leader flag *"crime_family_known"*
- **If the following is true:**
  - Years passed: 66
  - Country flag *"orion_free_states"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "orionSpecies" exists
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:OrionSpecies
    - Name: D'Onni Tendi
    - Gender: Male
    - +18 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Corrupt
      - Trait: Syndicate Associate
      - Trait: Crime Family
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"syndicate_donni"*
      - Hero Recruit Message: **yes**
      - Set leader flag *"crime_family_known"*
      - Change Leader Portrait: CharDonni
- **If the following is true:**
  - Years passed: 78
  - Country flag *"orion_free_states"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "orionSpecies" exists
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:OrionSpecies
    - Name: Melani D'Ian
    - Gender: Female
    - +18 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Suspected Arms Dealer
      - Trait: Syndicate Associate
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"syndicate_dian"*
      - Hero Recruit Message: **yes**
- **If the following is true:**
  - Years passed: 79
  - Country flag *"orion_free_states"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "orionSpecies" exists
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:OrionSpecies
    - Name: D'Erika Tendi
    - Gender: Female
    - +18 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Trickster
      - Trait: Syndicate Associate
      - Trait: Crime Family
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"derikatendi"*
      - Hero Recruit Message: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader_tng.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md)
- depth 2: [Mysterious Signal Detected](https://www.stnewhorizons.org/ai/events/STH_cause_effect.102.md) (`STH_cause_effect.102`)
- depth 3: [`STH_hero_leader_tng.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.10.md)
- depth 4: [`STH_hero_leader_tng.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.1.md)
- depth 5: [`STH_hero_leader_tng.60`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng.60.md) <- **this event**

## Flags set by this event

`brttendi`, `crime_family_known`, `derikatendi`, `shonatendi`, `syndicate_dian`, `syndicate_donni`, `syndicate_flith`, `syndicate_raimus`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
