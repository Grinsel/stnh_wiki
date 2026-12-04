# Pirates spotted

- **Type:** Event
- **ID:** `STH_gomtuu.11`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.11](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Pirates spotted (text key `STH_gomtuu.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_maquisValJean` ([image](https://www.stnewhorizons.org/pictures/maquisValJean.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

Before Gomtuu can answer the question, the creature is interrupted by the sudden arrival of a band of space pirates.

These formidable ships appear heavily armed and hostile and are attempted to hail us. They appear to be from the same clan that attacked us earlier.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Species class is **Humanoid**
  - **Owner Species:**
    - Remember this as target *"nausicaanGomtuuPirates2"*
- **Create a new species:**
  - Name: NAME Pirates
  - Class: Humanoid
  - Portrait:
  - Traits:
  - Namelist: PRT1
- **Create a new country:**
  - Name: NAME Pirates
  - Type: Enclave
  - Species: Event Target:Nausicaan Tribes
  - Name List: MAM2
  - **Flag:**
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - black
      - black
      - null
      - null
  - **Effect:**
    - Set country flag *"sth_event_country"*
- **The newly created country:**
  - Remember this globally as target *"Gomtuu_nau_pirates2"*
  - Set country flag *"Gomtuu_nau_pirates2"*
- **Target "Gomtuu nau pirates2":**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:Nausicaan Tribes
    - Name:
    - +4 Skill
- **The newly created leader:**
  - Remember this globally as target *"gomtuu_pirate_leader2"*
- **The newly created country:**
  - Establish Communications No Message: Root.Owner
  - Remember this globally as target *"gomtuuPirates"*
  - Set country flag *"gomtuu_pirate_country"*
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
    - Name: NAME Pirates
    - **Effect:**
      - +100 Set Aggro Range
      - Set Fleet Stance: Passive
      - Set Aggro Range Measure From: Self
      - Assign leader: Target "gomtuu pirate leader2"
      - Transfer ownership to: PREV
      - Set fleet flag *"gomtuu_pirate_attack_fleet"*
      - Remember this as target *"gomtuu_pirate_attack_fleet"*
      - Remember this globally as target *"gomtuu_pirate_attack_fleet"*
      - **Create a new ship:**
        - Name:
        - Design: NAME Black Earl
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Black Earl
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Black Earl
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Black Earl
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Corsair
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Corsair
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Corsair
        - Graphical Culture: Pirate 01
      - **Set Location:**
        - **Target:** event_target:gomtuu_final_location
        - +10 Distance
        - +1 Angle
- **Set Relation Flag:**
  - Who: Root
  - Flag: Gomtuu Pirate Enemy

## Options (1)

1. What could they want?

## Option 1 of 1: What could they want?

Button text key: `STH_gomtuu.11.a`

### Effects

- **Target "Gomtuu nau pirates2":**
  - **Set Faction Hostility:**
    - Become hostile towards no
- Trigger event [STH_gomtuu.12](https://www.stnewhorizons.org/ai/events/STH_gomtuu.12.md) after 1 days

### Triggers events

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_gomtuu.12.md) (`STH_gomtuu.12`)

## Triggered By (1)

Events that fire this event:

- [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_gomtuu.10.md) (`STH_gomtuu.10`) - via option 6 "Why did you allow us to find you now?", option 7 "Can we help you?"

## Triggers (1)

Events this event fires:

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_gomtuu.12.md) (`STH_gomtuu.12`) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_gomtuu.10.md) (`STH_gomtuu.10`)
- depth 3: [Pirates spotted](https://www.stnewhorizons.org/ai/events/STH_gomtuu.11.md) (`STH_gomtuu.11`) <- **this event**

## Flags set by this event

`Gomtuu_nau_pirates2`, `gomtuu_pirate_attack_fleet`, `gomtuu_pirate_country`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
