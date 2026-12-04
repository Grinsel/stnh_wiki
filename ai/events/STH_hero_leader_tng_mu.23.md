# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_leader_tng_mu.23`
- **Listed in:** [Events > STH_hero_leader_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.23](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader_tng_mu` (faction: generic, category: misc, 13 events)
- **Title:** Career decision to be made (text key `STH_hero_leader.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_captainPicardDay1` ([image](https://www.stnewhorizons.org/pictures/captainPicardDay1.webp))
- **Source file:** `STH_tng_mu_scenario_hero_leader_events.txt`

## Description

Jean-Luc Picard caused a stir in rural France when he left his family's vineyard to join Starfleet Academy, he became one of the most successful cadets in his class becoming an expert in archeology and command. Picard served on a number of prominent ships before taking the initiative during a crisis on the USS Stargazer and saving the lives of the crew with the now famous 'Picard Manoverver'. Should Picard become a heroic Scientist capable of commanding a Flagship or a heroic Admiral?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader_tng_mu.23 - Picard Choice"*

## Options (2)

1. Heroic Scientist
2. Heroic Admiral

## Option 1 of 2: Heroic Scientist

Button text key: `sth_heroic_scientist`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Jean-Luc Picard
  - Gender: Male
  - +20 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Egalitarian
  - Custom Description: Jean-Luc Picard is a celebrated Starfleet officer, archaeologist, writer, historian, diplomat, and philanthropist, born on Earth, in France. He left the family vineyard to make his name amongst the stars.
  - Custom Catch Phrase: Make it so!
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Loyal Leader
    - Trait: Elite Admiral
    - Trait: Bloodthirsty
  - **Effect:**
    - Change Background Job: Starfleet Captain
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"jeanlucPicard"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Picard / Shinzon
    - Terran Hero Recruit Message: **yes**
    - **Change Leader Birthday2:**
      - BIRTHDAY: 2305
    - Set leader flag *"assassination_priority"*

### Flags set

`assassination_priority`, `fixPortrait`, `jeanlucPicard`, `sthero`

## Option 2 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Jean-Luc Picard
  - Gender: Male
  - +20 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Egalitarian
  - Custom Description: Jean-Luc Picard is a celebrated Starfleet officer, archaeologist, writer, historian, diplomat, and philanthropist, born on Earth, in France. He left the family vineyard to make his name amongst the stars.
  - Custom Catch Phrase: Make it so!
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Fights Up Close
    - Trait: Legendary Admiral
  - **Effect:**
    - Change Background Job: Starfleet Captain
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"jeanlucPicard"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Picard / Shinzon
    - Terran Hero Recruit Message: **yes**
    - **Change Leader Birthday2:**
      - BIRTHDAY: 2305
    - Set leader flag *"assassination_priority"*

### Flags set

`assassination_priority`, `fixPortrait`, `jeanlucPicard`, `sthero`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader_tng_mu.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader3.11`](https://www.stnewhorizons.org/ai/events/STH_hero_leader3.11.md)
- depth 2: [`STH_occupation_situation.100`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.100.md)
- depth 3: [`STH_hero_leader_tng_mu.50`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.50.md)
- depth 4: [`STH_hero_leader_tng_mu.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.1.md)
- depth 5: [`STH_hero_leader_tng_mu.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.10.md)
- depth 6: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader_tng_mu.23.md) (`STH_hero_leader_tng_mu.23`) <- **this event**

## Flags set by this event

`assassination_priority`, `fixPortrait`, `jeanlucPicard`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
