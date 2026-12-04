# Bombardment Protocol Enhancement

- **Type:** Event
- **ID:** `STH_borg_story.200`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.200](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Bombardment Protocol Enhancement (text key `STH_borg_story.200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `borg_room` ([image](https://www.stnewhorizons.org/pictures/borg_room.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Opening transwarp communication protocol with Main Administrative Node...

Report from data archive in \[borg_random_system.GetBorgCoordinates\]...

Title: Enhanced Surface Bombardment

Main Node. Accumulation of data resources in local archive has reached a key potential in the field of wide-area tactical transporters. Local network reports a \[Root.random_perc\]% possibility of adapting this development for greater use in the Collective. Application of distinctiveness requires combat-efficient biological template. Select drone species template for protocol reconfiguration. Comply.

## Trigger Conditions

The event can only fire if:

- Is an Assimilator empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Physics Scientist: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - Is a colony
  - **The star system:**
    - Remember this as target *"borg_random_system"*
- Generate Stored Random Number: **yes**
- Set variable *"random_perc"* = stored_random_number
- **Modulo Variable:**
  - Which: Random Perc
  - `value = 100`
- **Divide Variable:**
  - Which: Random Perc
  - `value = 10`
- Set variable *"random_perc"* = 90
- **Random Owned Pop Group:**
  - **Where:**
    - Is Strong Species: **yes**
    - **Not:** Is the same as The root scope -> Owner Species
  - **The species:**
    - Remember this as target *"heavy_tactical_drone_candidate_species_1"*
  - Remember this as target *"heavy_tactical_drone_candidate_1"*
- **If the following is true:**
  - Target "heavy tactical drone candidate species 1" exists
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Is Strong Species: **yes**
      - **Not:** Is the same as The root scope -> Owner Species
      - **The species:**
        - **Not:** Is Exact Same Species: Event Target:Heavy Tactical Drone Candidate Species 1
    - **The species:**
      - Remember this as target *"heavy_tactical_drone_candidate_species_2"*
    - Remember this as target *"heavy_tactical_drone_candidate_2"*
- **If the following is true:**
  - Target "heavy tactical drone candidate species 2" exists
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Is Strong Species: **yes**
      - **Not:** Is the same as The root scope -> Owner Species
      - **The species:**
        - **None of these:**
          - Is Exact Same Species: Event Target:Heavy Tactical Drone Candidate Species 1
          - Is Exact Same Species: Event Target:Heavy Tactical Drone Candidate Species 2
    - **The species:**
      - Remember this as target *"heavy_tactical_drone_candidate_species_3"*
    - Remember this as target *"heavy_tactical_drone_candidate_3"*
- **If the following is true:**
  - Target "heavy tactical drone candidate species 3" exists
- **Then do:**
  - **Random Owned Pop Group:**
    - **Where:**
      - Is Strong Species: **yes**
      - **Not:** Is the same as The root scope -> Owner Species
      - **The species:**
        - **None of these:**
          - Is Exact Same Species: Event Target:Heavy Tactical Drone Candidate Species 1
          - Is Exact Same Species: Event Target:Heavy Tactical Drone Candidate Species 2
          - Is Exact Same Species: Event Target:Heavy Tactical Drone Candidate Species 3
    - **The species:**
      - Remember this as target *"heavy_tactical_drone_candidate_species_4"*
    - Remember this as target *"heavy_tactical_drone_candidate_4"*

## Options (8)

1. Can you provide more information?
2. Utilize standard Borg drones.
3. Utilize the \[heavy_tactical_drone_candidate_1.GetBorgSpecies\] tactical drone template
4. Utilize the \[heavy_tactical_drone_candidate_2.GetBorgSpecies\] tactical drone template.
5. Utilize the \[heavy_tactical_drone_candidate_3.GetBorgSpecies\] tactical drone template
6. Utilize the \[heavy_tactical_drone_candidate_4.GetBorgSpecies\] tactical drone template
7. Revise list.
8. Ask again in six months.

## Option 1 of 8: Can you provide more information?

Button text key: `STH_technology.1002.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Our largest vessels will supplement their standard orbital bombardment strategy with deployment of enhanced tactical drones of the chosen species. The default bombardment stance of Borg Cubes will now include automatic landing of Heavy Tactical Drone armies once the planet reaches at least 75% devastation. Each Cube will deploy 3 armies every 180 days.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 8: Utilize standard Borg drones.

Button text key: `STH_borg_story.200.a`

### Effects

- ***Behind the scenes:***
  - **Owner Species:**
    - Remember this globally as target *"heavy_tactical_drone_species"*
- Set country flag *"enhanced_borg_bombardment"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Flags set

`enhanced_borg_bombardment`

## Option 3 of 8: Utilize the \[heavy_tactical_drone_candidate_1.GetBorgSpecies\] tactical drone template

Button text key: `STH_borg_story.200.b`

### Shows if

The option is only shown if:

- Target "heavy tactical drone candidate 1" exists

### Effects

- ***Behind the scenes:***
  - **Target "heavy tactical drone candidate 1":**
    - Remember this globally as target *"heavy_tactical_drone_species"*
- Set country flag *"enhanced_borg_bombardment"*

### Flags set

`enhanced_borg_bombardment`

## Option 4 of 8: Utilize the \[heavy_tactical_drone_candidate_2.GetBorgSpecies\] tactical drone template.

Button text key: `STH_borg_story.200.c`

### Shows if

The option is only shown if:

- Target "heavy tactical drone candidate 2" exists

### Effects

- ***Behind the scenes:***
  - **Target "heavy tactical drone candidate 2":**
    - Remember this globally as target *"heavy_tactical_drone_species"*
- Set country flag *"enhanced_borg_bombardment"*

### Flags set

`enhanced_borg_bombardment`

## Option 5 of 8: Utilize the \[heavy_tactical_drone_candidate_3.GetBorgSpecies\] tactical drone template

Button text key: `STH_borg_story.200.d`

### Shows if

The option is only shown if:

- Target "heavy tactical drone candidate 3" exists

### Effects

- ***Behind the scenes:***
  - **Target "heavy tactical drone candidate 3":**
    - Remember this globally as target *"heavy_tactical_drone_species"*
- Set country flag *"enhanced_borg_bombardment"*

### Flags set

`enhanced_borg_bombardment`

## Option 6 of 8: Utilize the \[heavy_tactical_drone_candidate_4.GetBorgSpecies\] tactical drone template

Button text key: `STH_borg_story.200.e`

### Shows if

The option is only shown if:

- Target "heavy tactical drone candidate 4" exists

### Effects

- ***Behind the scenes:***
  - **Target "heavy tactical drone candidate 4":**
    - Remember this globally as target *"heavy_tactical_drone_species"*
- Set country flag *"enhanced_borg_bombardment"*

### Flags set

`enhanced_borg_bombardment`

## Option 7 of 8: Revise list.

Button text key: `STH_borg_story.200.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_borg_story.200](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md)

### Triggers events

- [Bombardment Protocol Enhancement](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) (`STH_borg_story.200`)

## Option 8 of 8: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_borg_story.200](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Bombardment Protocol Enhancement](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) (`STH_borg_story.200`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **Every Owned Ship:**
  - Trigger event [STH_borg.6](https://www.stnewhorizons.org/ai/events/STH_borg.6.md)

## Triggered By (2)

Events that fire this event:

- [Bombardment Protocol Enhancement](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) (`STH_borg_story.200`) - via option 7 "Revise list.", option 8 "Ask again in six months."
- [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_borg.6`](https://www.stnewhorizons.org/ai/events/STH_borg.6.md) - from the event's own effects (not a specific option)
- [Bombardment Protocol Enhancement](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) (`STH_borg_story.200`) - from option 7, option 8

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md)
- depth 1: [Bombardment Protocol Enhancement](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) (`STH_borg_story.200`) <- **this event**
- depth 1: [Anomalous Chronometric Signal](https://www.stnewhorizons.org/ai/events/STH_borg_story.250.md) (`STH_borg_story.250`)
- depth 1: [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1021.md) (`STH_technology.1021`)
- depth 1: [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) (`STH_technology.1022`)
- depth 1: [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1023.md) (`STH_technology.1023`)
- depth 2: [`STH_borg.6`](https://www.stnewhorizons.org/ai/events/STH_borg.6.md)

## Flags set by this event

`enhanced_borg_bombardment`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
