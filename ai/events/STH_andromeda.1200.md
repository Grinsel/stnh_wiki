# STH_andromeda.1200

- **Type:** Event
- **ID:** `STH_andromeda.1200`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1200](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_andromedan_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"extradimensional_third_portal"* is set
- Country type is **Extradimensional**
- **For any country where:**
  - Country type is **Extradimensional**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"extradimensional_third_portal"*
- **Pick a random country:**
  - **Where:**
    - Country type is **Extradimensional**
  - **Random System Within Border:**
    - **Where:**
      - **None of these:**
        - Star class is **Pulsar**
        - Star class is **Binary Stars**
        - Star flag *"andromeda_origin_system"* is set
        - Star flag *"extradimensional_second_portal_system"* is set
    - Set star flag *"extradimensional_third_portal_system"*
    - Remember this as target *"third_portal_system"*
    - **Random System Planet:**
      - Remember this as target *"third_portal_planet"*
      - **Target "andromeda invader":**
        - **Create a new fleet:**
          - Name: NAME Dimensional Portal
          - **Effect:**
            - Transfer ownership to: PREV
            - **Create a new ship:**
              - Name:
              - Design: NAME Vehement Portal
              - Graphical Culture: Extra Dimensional 03
              - **Effect:**
                - Set ship flag *"vehement_portal"*
            - **Set Location:**
              - **Target:** event_target:third_portal_planet
              - +40 Distance
              - Angle:
            - Remember this as target *"third_portal"*
            - Trigger event [STH_andromeda.1203](https://www.stnewhorizons.org/ai/events/STH_andromeda.1203.md) after 1 days
            - Trigger event [STH_andromeda.1203](https://www.stnewhorizons.org/ai/events/STH_andromeda.1203.md) after 5 days
            - Trigger event [STH_andromeda.1203](https://www.stnewhorizons.org/ai/events/STH_andromeda.1203.md) after 15 days
            - Trigger event [STH_andromeda.1203](https://www.stnewhorizons.org/ai/events/STH_andromeda.1203.md) after 30 days
            - Trigger event [STH_andromeda.1203](https://www.stnewhorizons.org/ai/events/STH_andromeda.1203.md) after 45 days
            - Trigger event [STH_andromeda.1203](https://www.stnewhorizons.org/ai/events/STH_andromeda.1203.md) after 60 days
            - Trigger event [STH_andromeda.1203](https://www.stnewhorizons.org/ai/events/STH_andromeda.1203.md) after 150 days
            - Trigger event [STH_andromeda.1203](https://www.stnewhorizons.org/ai/events/STH_andromeda.1203.md) after 350 days
            - Trigger event [STH_andromeda.1206](https://www.stnewhorizons.org/ai/events/STH_andromeda.1206.md) after 20 days
            - Trigger event [STH_andromeda.1206](https://www.stnewhorizons.org/ai/events/STH_andromeda.1206.md) after 25 days
            - Trigger event [STH_andromeda.1206](https://www.stnewhorizons.org/ai/events/STH_andromeda.1206.md) after 90 days
            - Trigger event [STH_andromeda.1206](https://www.stnewhorizons.org/ai/events/STH_andromeda.1206.md) after 210 days
            - **Target "andromeda invader":**
              - Trigger event [STH_andromeda.1260](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md) after 550 days
        - **Randomly choose one of:**
          - **25:**
            - **Create a new leader:**
              - Class: Commander
              - Species: Event Target:AndromedanSpecies
              - Name:
              - +3 Skill
              - **Traits:**
                - Trait: Ethereal
          - **25:**
            - **Create a new leader:**
              - Class: Commander
              - Species: Event Target:AndromedanSpecies
              - Name:
              - +3 Skill
              - **Traits:**
                - Trait: Dimensional Stutter
          - **50:**
            - **Create a new leader:**
              - Class: Commander
              - Species: Event Target:AndromedanSpecies
              - Name:
              - +3 Skill
        - **Create a new fleet:**
          - **Effect:**
            - Transfer ownership to: PREV
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Assault Cruiser
              - Graphical Culture: Andromedan 01
            - Assign leader: last_created_leader
            - **Repeat while:**
              - `count = 20`
              - **Create a new ship:**
                - Name:
                - Random Existing Design: Destroyer
                - Graphical Culture: Andromedan 01
            - **Repeat while:**
              - `count = 30`
              - **Create a new ship:**
                - Name:
                - Random Existing Design: Patrol Frigate
                - Graphical Culture: Andromedan 01
            - **Set Location:**
              - **Target:** event_target:third_portal
              - +5 Distance
              - Angle:
            - Set Fleet Stance: Aggressive
            - +500 Set Aggro Range
            - Set Aggro Range Measure From: Self
            - Set Fleet Bombardment Stance: Armageddon
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "andromeda invaders"
        - Set starbase size: **Invader Starbase**
    - **The star:**
      - **Create Ambient Object:**
        - Type: Extradimensional 2
        - Location: This
      - **Last Created Ambient Object:**
        - Set Ambient Object Flag: Extradimensional System Effect 2
        - **Set Location:**
          - **Target:** prev
          - +0 Distance
          - Angle:
  - Establish Communications No Message: Event Target:Andromeda Invaders
- Trigger event [observer.38](https://www.stnewhorizons.org/ai/events/observer.38.md)
- **Target "andromeda invaders":**
  - **Random Controlled Ship:**
    - Trigger event [STH_andromeda.1280](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md)
- **For every country:**
  - **Where:**
    - Is a normal country OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
  - Trigger event [STH_andromeda.1210](https://www.stnewhorizons.org/ai/events/STH_andromeda.1210.md) after 1 days
- Establish Communications No Message: Event Target:Andromeda Invaders

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (5)

Events this event fires:

- [`STH_andromeda.1203`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1203.md) - from the event's own effects (not a specific option)
- [`STH_andromeda.1206`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1206.md) - from the event's own effects (not a specific option)
- [Third Portal](https://www.stnewhorizons.org/ai/events/STH_andromeda.1210.md) (`STH_andromeda.1210`) - from the event's own effects (not a specific option)
- [`STH_andromeda.1260`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md) - from the event's own effects (not a specific option)
- [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)
- depth 4: [`STH_andromeda.1260`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md)
- depth 5: [`STH_andromeda.1200`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1200.md) <- **this event**

## Flags set by this event

`extradimensional_system_effect_2`, `extradimensional_third_portal`, `extradimensional_third_portal_system`, `vehement_portal`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
