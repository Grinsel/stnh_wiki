# STH_borg.1001

- **Type:** Event
- **ID:** `STH_borg.1001`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1001](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Is AI-controlled
    - Is Borg Empire: **yes**
  - Remember this as target *"borgCollective"*
  - **The species:**
    - Remember this globally as target *"borgSpecies"*
- Remember this as target *"owner"*
- **The source's source:**
  - **The star system:**
    - Remember this as target *"solar_system"*
    - **Spawn Planet:**
      - Class: Unicomplex Section
      - Location: Fromfrom
      - `size = 15`
      - **Init Effect:**
        - Clear Deposits: **yes**
        - Set planet flag *"sth_borg_habitat_deposits_cleaned"*
        - Remember this as target *"unicomplexSpawn"*
        - Change Pc: Unicomplex Section
        - **Set Planet Entity:**
          - Entity: Orbital Habitat Entity
          - Graphical Culture: Borg 01
        - Set Unicomplex Number Flag: **yes**
        - Set Unicomplex System Number Flag: **yes**
        - Set Unicomplex Name: **yes**
        - **Set Surveyed:**
          - Surveyed: **yes**
          - Surveyor: FROM
        - Transfer ownership to: Target "borgCollective"
        - **Generate Starting Pops:**
          - +1900 Pops Species 1
          - Pops Ethic 1: Fanatic Collectivist
        - Generate Borg Unicomplex Start Buildings: **yes**
        - Show megastructure icon: yes
        - Set Carrier Flag: Megastructure
        - Set Carrier Flag: UnicomplexGreen
        - Set Carrier Flag: Habitat
        - Unicomplex Defense Perimeter: **yes**
        - **Create Ambient Object:**
          - Type: Borg Unimatrix Structure 01 Object
          - Location: Planet
          - **Entity Offset:**
            - `min = 0`
            - `max = 0`
          - **Entity Offset Height:**
            - `min = -20`
            - `max = -20`
          - Entity Face Object: Star
  - Remove Megastructure: This

## Triggered By (1)

Events that fire this event:

- [`STH_borg.1010`](https://www.stnewhorizons.org/ai/events/STH_borg.1010.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_borg.1010`](https://www.stnewhorizons.org/ai/events/STH_borg.1010.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.1010`](https://www.stnewhorizons.org/ai/events/STH_borg.1010.md)
- depth 1: [`STH_borg.1001`](https://www.stnewhorizons.org/ai/events/STH_borg.1001.md) <- **this event**

## Flags set by this event

`sth_borg_habitat_deposits_cleaned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
