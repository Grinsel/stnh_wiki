# STH_andromeda.1267

- **Type:** Event
- **ID:** `STH_andromeda.1267`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1267](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1267)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_andromedan_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country type is **Extradimensional**
  - **Any one of:**
    - **Count Controlled Ship:**
      - **Where:**
        - Ship size is **%N/C%**
      - Count: more than 0
    - **For any country where:**
      - **All of:**
        - Country type is **Portal Holder**
        - **Count Controlled Ship:**
          - **Where:**
            - Ship size is **%N/C%**
            - Is Within Borders Of: Root.Owner
          - Count: more than 0
  - Country type is **Extradimensional**
  - Num Ships: fewer than 2001

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [STH_andromeda.1266](https://www.stnewhorizons.org/ai/events/STH_andromeda.1266.md) after 6 days
  - **Pick a random country:**
    - **Where:**
      - Country type is **Portal Holder**
    - **Random Controlled Ship:**
      - **Where:**
        - Ship size is **%N/C%**
        - Is Within Borders Of: Root
      - Remember this as target *"dimensional_portal"*
  - **Random Controlled Ship:**
    - **Where:**
      - Ship size is **%N/C%**
    - Remember this as target *"dimensional_portal"*
  - **Owner Species:**
    - Remember this as target *"extradimensional_species"*
  - **If the following is true:**
    - Country type is **Extradimensional**
  - **Then do:**
    - **Randomly choose one of:**
      - **25:**
        - **Create a new leader:**
          - Class: Commander
          - Species: Event Target:AndromodianSpecies
          - Name:
          - +3 Skill
          - **Traits:**
            - Trait: Ethereal
      - **25:**
        - **Create a new leader:**
          - Class: Commander
          - Species: Event Target:AndromodianSpecies
          - Name:
          - +3 Skill
          - **Traits:**
            - Trait: Dimensional Stutter
      - **50:**
        - **Create a new leader:**
          - Class: Commander
          - Species: Event Target:AndromodianSpecies
          - Name:
          - +3 Skill
    - **Create a new fleet:**
      - **Effect:**
        - Transfer ownership to: ROOT -> The owner
        - **Create a new ship:**
          - Name:
          - Random Existing Design: Flagship
          - Graphical Culture: Andromedan 01
        - Assign leader: last_created_leader
        - **Repeat while:**
          - `count = 10`
          - **Create a new ship:**
            - Name:
            - Random Existing Design: Assault Vessel
            - Graphical Culture: Andromedan 01
        - **Repeat while:**
          - `count = 15`
          - **Create a new ship:**
            - Name:
            - Random Existing Design: Destroyer
            - Graphical Culture: Andromedan 01
        - **Repeat while:**
          - `count = 20`
          - **Create a new ship:**
            - Name:
            - Random Existing Design: Patrol Frigate
            - Graphical Culture: Andromedan 01
        - **Set Location:**
          - **Target:** event_target:dimensional_portal
          - +5 Distance
          - Angle:
        - Set Fleet Stance: Aggressive
        - +500 Set Aggro Range
        - Set Aggro Range Measure From: Self
        - Set Fleet Bombardment Stance: Armageddon

## Triggered By (1)

Events that fire this event:

- [`STH_andromeda.1301`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_andromeda.1266`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1266.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)
- depth 4: [`STH_andromeda.1260`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md)
- depth 5: [`STH_andromeda.1266`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1266.md)
- depth 6: [`STH_andromeda.1267`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1267.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
