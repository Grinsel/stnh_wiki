# game_start.72

- **Type:** Event
- **ID:** `game_start.72`
- **Listed in:** [Events > game_start](https://www.stnewhorizons.org/ai/events/groups/game-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.72](https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.72)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `game_start` (faction: generic, category: misc, 12 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `game_start.txt`

## Trigger Conditions

The event can only fire if:

- Is AI-controlled
- **Not:** Country type is **Primitive**
- Is not a Gestalt Consciousness
- Is Nomadic: **no**
- Is not an Assimilator
- ruler exists
- Is All Countries And Primitives: OR Country type is **Unaffected Race**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "\[THIS.GetName\] councils positions unlocked"*
- **If the following is true:**
  - **None of the following:**
    - **Has Councilor:**
      - Councilor: Minister of Defense
- **Then do:**
  - **If the following is true:**
    - Has War Council: **no**
  - **Then do:**
    - +1 Unlock Council Slots
    - Set Council Position To Council: Minister of Defense
  - **If the following is true:**
    - **For any owned leader where:**
      - Leader Class: Commander
      - Is Councilor: **no**
      - Is not the ruler
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader Class: Commander
        - Is Councilor: **no**
        - Is not the ruler
      - Set Council Position: Minister of Defense
  - **Otherwise:**
    - **Create a new leader:**
      - Class: Commander
      - Name:
      - Species: Owner Main Species
    - **The newly created leader:**
      - **If the following is true:**
        - Has Base Skill: more than 1
        - +0 Num Traits
      - **Then do:**
        - Gain trait: **Random Common**
    - **The newly created leader:**
      - Set Council Position: Minister of Defense
- **If the following is true:**
  - Has War Council: **yes**
- **Then do:**
  - +1 Unlock Council Slots
  - Set Council Position To Council: Minister of War
  - **If the following is true:**
    - **For any owned leader where:**
      - Leader Class: Commander
      - Is Councilor: **no**
      - Is not the ruler
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader Class: Commander
        - Is Councilor: **no**
        - Is not the ruler
      - Set Council Position: Minister of War
  - **Otherwise:**
    - **Create a new leader:**
      - Class: Commander
      - Name:
      - Species: Owner Main Species
    - **The newly created leader:**
      - **If the following is true:**
        - Has Base Skill: more than 1
        - +0 Num Traits
      - **Then do:**
        - Gain trait: **Random Common**
    - **The newly created leader:**
      - Set Council Position: Minister of War
- **If the following is true:**
  - **None of the following:**
    - **Has Councilor:**
      - Councilor: Head of Research
- **Then do:**
  - **If the following is true:**
    - Requires Paragon DLC
  - **Then do:**
    - +1 Unlock Council Slots
    - Set Council Position To Council: Head of Research
    - **If the following is true:**
      - **For any owned leader where:**
        - Leader Class: Scientist
        - Is Councilor: **no**
        - Is not the ruler
    - **Then do:**
      - **Pick a random owned leader:**
        - **Where:**
          - Leader Class: Scientist
          - Is Councilor: **no**
          - Is not the ruler
        - Set Council Position: Head of Research
    - **Otherwise:**
      - **Create a new leader:**
        - Class: Scientist
        - Name:
        - Species: Owner Main Species
      - **The newly created leader:**
        - **If the following is true:**
          - Has Base Skill: more than 1
          - +0 Num Traits
        - **Then do:**
          - Gain trait: **Random Common**
      - **The newly created leader:**
        - Set Council Position: Head of Research
- **If the following is true:**
  - Has valid civic: **Fanatic Purifiers**
  - Requires Paragon DLC
  - **None of the following:**
    - **Has Councilor:**
      - Councilor: Minister of War Production
- **Then do:**
  - +1 Unlock Council Slots
  - Set Council Position To Council: Minister of War Production
  - **If the following is true:**
    - **For any owned leader where:**
      - Leader Class: Commander
      - Is Councilor: **no**
      - Is not the ruler
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader Class: Commander
        - Is Councilor: **no**
        - Is not the ruler
      - Set Council Position: Minister of War Production
  - **Otherwise:**
    - **Create a new leader:**
      - Class: Commander
      - Name:
      - Species: Owner Main Species
    - **The newly created leader:**
      - **If the following is true:**
        - Has Base Skill: more than 1
        - +0 Num Traits
      - **Then do:**
        - Gain trait: **Random Common**
    - **The newly created leader:**
      - Set Council Position: Minister of War Production

## Triggered By (1)

Events that fire this event:

- [`sth_start.10014`](https://www.stnewhorizons.org/ai/events/sth_start.10014.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`sth_start.10016`](https://www.stnewhorizons.org/ai/events/sth_start.10016.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_start.10016`](https://www.stnewhorizons.org/ai/events/sth_start.10016.md)
- depth 1: [`sth_start.10014`](https://www.stnewhorizons.org/ai/events/sth_start.10014.md)
- depth 2: [`game_start.72`](https://www.stnewhorizons.org/ai/events/game_start.72.md) <- **this event**
- depth 2: [`game_start.73`](https://www.stnewhorizons.org/ai/events/game_start.73.md)
- depth 2: [`sth_start.12`](https://www.stnewhorizons.org/ai/events/sth_start.12.md)
- depth 2: [`sth_start.8`](https://www.stnewhorizons.org/ai/events/sth_start.8.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
