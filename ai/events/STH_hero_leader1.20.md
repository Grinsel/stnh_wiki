# STH_hero_leader1.20

- **Type:** Event
- **ID:** `STH_hero_leader1.20`
- **Listed in:** [Events > STH_hero_leader1](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.20](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.20)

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

- Country flag *"orion_free_states"* is set
- **Any Owned Pop Species:**
  - Species class is **Humanoid**
- Target "orionSpecies" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: 4
  - Is Member World: **no**
  - **Not:** Country flag *"harradsar_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:OrionSpecies
    - Name: Harrad-Sar
    - Gender: Male
    - +40 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Suspected Arms Dealer
      - Trait: Corrupt
      - Trait: Syndicate Associate
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"harradsar"*
      - Hero Recruit Message: **yes**
  - Set country flag *"harradsar_spawned"*
  - *Log: "Harrad Spawned"*
- **If the following is true:**
  - Years passed: 5
  - Is Member World: **no**
  - **Not:** Country flag *"oriondnesh_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:OrionSpecies
    - Name: D'Nesh
    - Gender: Female
    - +24 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Syndicate Associate
      - Trait: Trickster
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"oriondnesh"*
      - Hero Recruit Message: **yes**
  - Set country flag *"oriondnesh_spawned"*
  - *Log: "DNesh Spawned"*
- **If the following is true:**
  - Years passed: 6
  - Is Member World: **no**
  - **Not:** Country flag *"orionmaras_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:OrionSpecies
    - Name: Maras
    - Gender: Female
    - +22 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Cautious
      - Trait: Trickster
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"orionmaras"*
      - Hero Recruit Message: **yes**
  - Set country flag *"orionmaras_spawned"*
  - *Log: "Maras Spawned"*
- **If the following is true:**
  - Years passed: 4
  - Is Member World: **no**
  - **Not:** Country flag *"orionnavaar_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:OrionSpecies
    - Name: Navaar
    - Gender: Female
    - +22 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Trickster
      - Trait: Gale-Speed
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"orionnavaar"*
      - Hero Recruit Message: **yes**
  - Set country flag *"orionnavaar_spawned"*
  - *Log: "Navaar Spawned"*
- **If the following is true:**
  - Years passed: 190
  - Is Member World: **no**
  - **Not:** Country flag *"syndicate_flith_spawned"* is set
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
  - Set country flag *"syndicate_flith_spawned"*
  - *Log: "Flith Spawned"*
- **If the following is true:**
  - Years passed: 185
  - Is Member World: **no**
  - **Not:** Country flag *"syndicate_raimus_spawned"* is set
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
  - Set country flag *"syndicate_raimus_spawned"*
  - *Log: "Raimus Spawned"*
- **If the following is true:**
  - Years passed: 195
  - Is Member World: **no**
  - **Not:** Country flag *"brttendi_spawned"* is set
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
  - Set country flag *"brttendi_spawned"*
  - *Log: "Dad Tendi Spawned"*
- **If the following is true:**
  - Years passed: 200
  - Is Member World: **no**
  - **Not:** Country flag *"shonatendi_spawned"* is set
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
  - Set country flag *"shonatendi_spawned"*
  - *Log: "Mum Tendi Spawned"*
- **If the following is true:**
  - Years passed: 220
  - Is Member World: **no**
  - **Not:** Country flag *"syndicate_donni_spawned"* is set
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
  - Set country flag *"syndicate_donni_spawned"*
  - *Log: "Donni Tendi Spawned"*
- **If the following is true:**
  - Years passed: 205
  - Is Member World: **no**
  - **Not:** Country flag *"syndicate_dian_spawned"* is set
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
  - Set country flag *"syndicate_dian_spawned"*
  - *Log: "Melani Spawned"*
- **If the following is true:**
  - Years passed: 245
  - Is Member World: **no**
  - **Not:** Country flag *"derikatendi_spawned"* is set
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
  - Set country flag *"derikatendi_spawned"*
  - *Log: "D'Erika Spawned"*

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader1.20`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.20.md) <- **this event**

## Flags set by this event

`brttendi`, `brttendi_spawned`, `crime_family_known`, `derikatendi`, `derikatendi_spawned`, `harradsar`, `harradsar_spawned`, `oriondnesh`, `oriondnesh_spawned`, `orionmaras`, `orionmaras_spawned`, `orionnavaar`, `orionnavaar_spawned`, `shonatendi`, `shonatendi_spawned`, `syndicate_dian`, `syndicate_dian_spawned`, `syndicate_donni`, `syndicate_donni_spawned`, `syndicate_flith`, `syndicate_flith_spawned`, `syndicate_raimus`, `syndicate_raimus_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
