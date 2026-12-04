# It's a trap!

- **Type:** Event
- **ID:** `STH_gomtuu.4`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.4](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** It's a trap! (text key `STH_gomtuu.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

As we start our investigations, it is clear that a trap has been set and we have fallen into it. As predicted we are not the only ships tracking the Tin Man.

Pirates are on a direct course with our fleet and appear intent on a fight. If we are to track down this mysterious entity, we will need to defeat these pirates first.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_gomtuu_ambush"*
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
  - Name: NAME Pirates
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
  - Remember this globally as target *"Gomtuu_nau_pirates"*
- **Target "Gomtuu nau pirates":**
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
  - Set country flag *"gomtuu_pirate_country"*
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
      - **Set Location:**
        - **Target:** event_target:sth_gomtuuDerelictLocation
        - +10 Distance
        - +1 Angle
- **Set Relation Flag:**
  - Who: Root
  - Flag: Gomtuu Pirate Enemy

## Options (1)

1. Red Alert.

## Option 1 of 1: Red Alert.

Button text key: `STH_gomtuu.4.a`

### Effects

- **The owner:**
  - Gain Minerals +200, Alloys +200
- ***Behind the scenes:***
  - Trigger event [STH_gomtuu.5](https://www.stnewhorizons.org/ai/events/STH_gomtuu.5.md) after 60 days

### Triggers events

- [A Vital Clue Found](https://www.stnewhorizons.org/ai/events/STH_gomtuu.5.md) (`STH_gomtuu.5`)

## Triggers (1)

Events this event fires:

- [A Vital Clue Found](https://www.stnewhorizons.org/ai/events/STH_gomtuu.5.md) (`STH_gomtuu.5`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [It's a trap!](https://www.stnewhorizons.org/ai/events/STH_gomtuu.4.md) (`STH_gomtuu.4`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [It's a trap!](https://www.stnewhorizons.org/ai/events/STH_gomtuu.4.md) (`STH_gomtuu.4`) <- **this event**
- depth 1: [A Vital Clue Found](https://www.stnewhorizons.org/ai/events/STH_gomtuu.5.md) (`STH_gomtuu.5`)

## Flags set by this event

`gomtuu_pirate_attack_fleet`, `gomtuu_pirate_country`, `sth_event_country`, `sth_gomtuu_ambush`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
