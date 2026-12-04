# Gomtuu worshipping Pirates?

- **Type:** Event
- **ID:** `STH_gomtuu.26`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.26](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Gomtuu worshipping Pirates? (text key `STH_gomtuu.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_generic_ship` ([image](https://www.stnewhorizons.org/pictures/generic.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

We have picked up a signal that appears to match the Pirates we encountered last year. They appear to have been impacted psychologically from their encounter with Gomtuu.

Who knows what it did to them? Sensors indicate they appear to have upgraded their ships and are on a direct course for one of our planets!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Species class is **Humanoid**
  - **Owner Species:**
    - Remember this as target *"nausicaanGomtuuPirates"*
- **Create a new species:**
  - Name: NAME Pirates
  - Class: Humanoid
  - Portrait:
  - Traits:
  - Namelist: PRT1
- **Create a new country:**
  - Name: Gomtuu Worshipping Pirates
  - Type: Pirate
  - Species: Event Target:NausicaanGomtuuPirates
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
  - Remember this globally as target *"Gomtuu_return_pirates"*
- **Target "Gomtuu return pirates":**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:NausicaanGomtuuPirates
    - Name:
    - +2 Skill
- **The newly created leader:**
  - Remember this globally as target *"gomtuu_pirate_leader"*
- **The newly created country:**
  - Establish Communications No Message: Root.Owner
  - Remember this globally as target *"gomtuuPirates"*
  - Set country flag *"gomtuu_worship_pirate_country"*
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **yes**
      - Is Boss: **yes**
    - Name: NAME Pirates
    - **Effect:**
      - +100 Set Aggro Range
      - Set Fleet Stance: Passive
      - Set Aggro Range Measure From: Self
      - Assign leader: Target "gomtuu pirate leader"
      - Transfer ownership to: PREV
      - Set fleet flag *"gomtuu_pirate_attack_fleet"*
      - Remember this as target *"gomtuu_pirate_attack_fleet"*
      - Remember this globally as target *"gomtuu_pirate_attack_fleet"*
      - **Create a new ship:**
        - Name:
        - Design: NAME Black Earl
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name: The Gomtuu Reborn
        - Design: NAME Pirate Galleon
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
        - Design: NAME Skull
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Skull
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Skull
        - Graphical Culture: Pirate 01
      - **Set Location:**
        - **Target:** event_target:sth_gomtuuDerelictLocation
        - +10 Distance
        - +1 Angle
- **Set Relation Flag:**
  - Who: Root
  - Flag: Gomtuu Pirate Enemy

## Options (1)

1. Our actions have returned to haunt us.

## Option 1 of 1: Our actions have returned to haunt us.

Button text key: `STH_gomtuu.26.a`

## Triggered By (2)

Events that fire this event:

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_gomtuu.12.md) (`STH_gomtuu.12`) - via option 2 "We concede, take Gomtuu."
- [`STH_gomtuu.29`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.29.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)
- depth 3: [`STH_gomtuu.29`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.29.md)
- depth 4: [Gomtuu worshipping Pirates?](https://www.stnewhorizons.org/ai/events/STH_gomtuu.26.md) (`STH_gomtuu.26`) <- **this event**

## Flags set by this event

`gomtuu_pirate_attack_fleet`, `gomtuu_worship_pirate_country`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
