# The Invasion Begins

- **Type:** Event
- **ID:** `STH_andromeda.11`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.11](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** The Invasion Begins (text key `STH_andromeda.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_andromeda` ([image](https://www.stnewhorizons.org/pictures/andromeda.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

\[Root.GetRulerTitle\] we are picking up energy signitures from various locations across the quadrant, it appears the Andromedan fleets are massing and forming gateways to bring in more ships.

We must prepare our fleets and rally the galaxy to come to defend itself.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Endgame Telemetry: Extradimensional
- Set global flag *"andromeda_invasion_happened"*
- Set global flag *"galactic_STH_andromeda_happened"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andromeda_crisis_country"* is set
  - Remember this globally as target *"andromeda_crisis_country"*
- **If the following is true:**
  - **Not:** Target "portal holder 1" exists
- **Then do:**
  - **Create a new country:**
    - Name: Space Portal
    - Type: Portal Holder
    - **Flag:**
      - **Icon:**
        - Category: Special
        - File: Extradimensional 01.Dds
      - **Background:**
        - Category: Backgrounds
        - File: Circle.Dds
      - **Colors:**
        - black
        - black
        - null
        - null
    - **Effect:**
      - Remember this globally as target *"portal_holder_1"*
      - **Every Playable Country:**
        - Establish Communications No Message: Event Target:Portal Holder 1
- **Pick a random country:**
  - **Where:**
    - Country type is **Portal Holder**
  - **Random Controlled Ship:**
    - Set ship flag *"unbidden_portal"*
  - Set country flag *"unbidden"*
- **Pick a random system:**
  - **Where:**
    - Is owned by Target "andromeda crisis country"
    - **None of the following:**
      - **Any System Planet:**
        - Is a colony
  - Set star flag *"andromeda_origin_system"*
  - Remember this as target *"andromeda_origin_system"*
  - **Random System Planet:**
    - Remember this as target *"andromeda_origin_planet"*
    - **Create a new species:**
      - Name: Andromodan Vanguard
      - Class: EXD
      - Namelist: Extradimensional
      - Portrait: Exd1
      - Traits:
      - **Effect:**
        - Remember this globally as target *"andromodianSpecies"*
    - **Create a new country:**
      - Name: Andromeda Invaders
      - Type: Extradimensional
      - Species: Event Target:AndromodianSpecies
      - Name List: Extradimensional
      - **Flag:**
        - **Icon:**
          - Category: Special
          - File: Extradimensional 01.Dds
        - **Background:**
          - Category: Backgrounds
          - File: Circle.Dds
        - **Colors:**
          - green
          - black
          - yellow
          - null
      - **Effect:**
        - Set country flag *"unbidden"*
        - **Create Ship Design:**
          - Design: NAME Void Shaper
        - Add Ship Design: Last Created Design
        - **Create Ship Design:**
          - Design: NAME Unbidden Anchor
        - Add Ship Design: Last Created Design
        - **Create Ship Design:**
          - Design: NAME Unbidden Starbase
        - Add Ship Design: Last Created Design
        - **Create Ship Design:**
          - Design: NAME Unbidden Portal
        - Add Ship Design: Last Created Design
        - Remember this globally as target *"andromeda_invaders"*
        - Set country flag *"andromeda_invaders"*
        - Establish Communications No Message: Event Target:Andromeda Crisis Country
        - **Set Faction Hostility:**
          - **Target:** event_target:andromeda_crisis_country
          - Become hostile towards no
        - Set Graphical Culture: Andromedan 01
        - Remember this as target *"extradimensionals"*
    - **Target "andromeda invaders":**
      - **Create Ship Design:**
        - Design: NAME Unbidden Portal
      - Add Ship Design: Last Created Design
      - **Create a new fleet:**
        - Name: Galactic Portal
        - **Effect:**
          - Transfer ownership to: PREV
          - **Create a new ship:**
            - Name:
            - Design: NAME Unbidden Portal
            - Graphical Culture: Extra Dimensional 01
            - **Effect:**
              - Set ship flag *"unbidden_portal"*
          - **Set Location:**
            - **Target:** event_target:andromeda_origin_planet
            - +40 Distance
            - Angle:
          - Remember this as target *"dimensional_portal"*
          - Trigger event [STH_andromeda.1003](https://www.stnewhorizons.org/ai/events/STH_andromeda.1003.md) after 15 days
          - Trigger event [STH_andromeda.1003](https://www.stnewhorizons.org/ai/events/STH_andromeda.1003.md) after 30 days
          - Trigger event [STH_andromeda.1003](https://www.stnewhorizons.org/ai/events/STH_andromeda.1003.md) after 55 days
          - Trigger event [STH_andromeda.1003](https://www.stnewhorizons.org/ai/events/STH_andromeda.1003.md) after 90 days
          - Trigger event [STH_andromeda.1003](https://www.stnewhorizons.org/ai/events/STH_andromeda.1003.md) after 180 days
          - Trigger event [STH_andromeda.1003](https://www.stnewhorizons.org/ai/events/STH_andromeda.1003.md) after 265 days
          - Trigger event [STH_andromeda.1003](https://www.stnewhorizons.org/ai/events/STH_andromeda.1003.md) after 340 days
          - Trigger event [STH_andromeda.1003](https://www.stnewhorizons.org/ai/events/STH_andromeda.1003.md) after 425 days
          - Trigger event [STH_andromeda.1003](https://www.stnewhorizons.org/ai/events/STH_andromeda.1003.md) after 550 days
          - Trigger event [STH_andromeda.1006](https://www.stnewhorizons.org/ai/events/STH_andromeda.1006.md) after 20 days
          - Trigger event [STH_andromeda.1006](https://www.stnewhorizons.org/ai/events/STH_andromeda.1006.md) after 25 days
          - Trigger event [STH_andromeda.1006](https://www.stnewhorizons.org/ai/events/STH_andromeda.1006.md) after 160 days
          - Trigger event [STH_andromeda.1006](https://www.stnewhorizons.org/ai/events/STH_andromeda.1006.md) after 310 days
          - **Target "extradimensionals":**
            - Trigger event [STH_andromeda.1260](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md) after 350 days
      - **Create a new leader:**
        - Class: Commander
        - Species: Event Target:AndromodianSpecies
        - Name:
        - +3 Skill
        - **Traits:**
          - Trait: Ethereal
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: PREV
          - **Create a new ship:**
            - Name:
            - Random Existing Design: Patrol Frigate
            - Graphical Culture: Andromedan 01
          - Assign leader: last_created_leader
          - **Repeat while:**
            - `count = 24`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Destroyer
              - Graphical Culture: Andromedan 01
          - **Repeat while:**
            - `count = 18`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Cruiser
              - Graphical Culture: Andromedan 01
          - **Repeat while:**
            - `count = 12`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Interdictor
              - Graphical Culture: Andromedan 01
          - **Repeat while:**
            - `count = 10`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Assault Vessel
              - Graphical Culture: Andromedan 01
          - **Repeat while:**
            - `count = 4`
            - **Create a new ship:**
              - Name:
              - Random Existing Design: Flagship
              - Graphical Culture: Andromedan 01
          - **Set Location:**
            - **Target:** event_target:dimensional_portal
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
      - Set Ambient Object Flag: Andromeda Origin System Effect 2
      - **Set Location:**
        - **Target:** prev
        - +0 Distance
        - Angle:
  - **Target "andromeda invaders":**
    - **Random Controlled Ship:**
      - Trigger event [STH_andromeda.1280](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md)
  - **Target "andromeda invaders":**
    - Remember this as target *"andromeda_country"*
  - **For every country:**
    - **Where:**
      - Is a normal country OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
      - **Intel Level:**
        - Level: High
        - System: Event Target:Andromeda Origin System
    - Trigger event [STH_andromeda.1007](https://www.stnewhorizons.org/ai/events/STH_andromeda.1007.md)
  - **For every country:**
    - **Where:**
      - Is a normal country OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
      - **None of the following:**
        - **Intel Level:**
          - Level: High
          - System: Event Target:Andromeda Origin System
    - Trigger event [STH_andromeda.1008](https://www.stnewhorizons.org/ai/events/STH_andromeda.1008.md)

## Options (1)

1. Let the war begin.

## Option 1 of 1: Let the war begin.

Button text key: `STH_andromeda.11.a`

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Is a normal country
      - Is at war
    - **Every War:**
      - **Where:**
        - **None of these:**
          - **Any War Participant:**
            - Country flag *"andromeda_invaders"* is set OR Country flag *"the_borg_collective"* is set OR Is an Assimilator empire OR Is Undine Empire:
      - End War Effect: **yes**
  - **For every country:**
    - **Where:**
      - Country type is **Fail text**
      - Is not an Assimilator
      - Is Undine Empire: **no**
      - **Not:** Is the same as The root scope
    - **Add Casus Belli:**
      - Type: Cb End Crisis Threat
      - Who: Event Target:Andromeda Invaders
      - `days = 360`
  - **Add Casus Belli:**
    - Type: Cb End Crisis Threat
    - Who: Event Target:Andromeda Invaders
    - `days = 360`
  - Remember this globally as target *"andromeda_war_primary"*
  - **Declare War:**
    - **Target:** event_target:andromeda_invaders
    - Attacker War Goal: Wg End Threat Crisis
  - **Every Playable Country:**
    - **Where:**
      - Country flag *"significant_power"* is set OR Country flag *"major_faction"* is set
      - Is at peace
    - Join War: Event Target:Andromeda War Primary

## Triggered By (2)

Events that fire this event:

- [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`) - via option 3 "Your help is most welcome.", option 4 "There must be no further impacts to the timeline."
- [Incoming hail from Starfleet](https://www.stnewhorizons.org/ai/events/STH_andromeda.9.md) (`STH_andromeda.9`) - via option 3 "Your help is most welcome.", option 4 "There must be no further impacts to the timeline."

## Triggers (6)

Events this event fires:

- [`STH_andromeda.1003`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1003.md) - from the event's own effects (not a specific option)
- [`STH_andromeda.1006`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1006.md) - from the event's own effects (not a specific option)
- [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1007.md) (`STH_andromeda.1007`) - from the event's own effects (not a specific option)
- [Galactic Power Surge](https://www.stnewhorizons.org/ai/events/STH_andromeda.1008.md) (`STH_andromeda.1008`) - from the event's own effects (not a specific option)
- [`STH_andromeda.1260`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md) - from the event's own effects (not a specific option)
- [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`) <- **this event**

## Flags set by this event

`andromeda_invaders`, `andromeda_invasion_happened`, `andromeda_origin_system`, `andromeda_origin_system_effect_2`, `galactic_STH_andromeda_happened`, `unbidden`, `unbidden_portal`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
