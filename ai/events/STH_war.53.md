# We have been betrayed!

- **Type:** Event
- **ID:** `STH_war.53`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.53](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** We have been betrayed! (text key `STH_war.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_standoff` ([image](https://www.stnewhorizons.org/pictures/standoff.webp))
- **Source file:** `STH_war_events.txt`

## Description

The defector has betrayed us, we received a coded message from a band of pirates giving away our location, before we could stop them they had stolen a shuttle and left for the pirate fleet. Our scans show that a huge pirate fleet has entered the system and on a direct course with our ships, we cannot lose any more ships, we must defend ourselves.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new species:**
  - Name: NAME Pirates
  - Class: Humanoid
  - Portrait:
  - Traits:
  - Namelist: PRT1
- **Create a new country:**
  - Name: NAME Pirates
  - Type: Pirate
  - Species: Event Target:Owner Species
  - Name List: PRT1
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
  - Establish Communications No Message: Root.Owner
  - Remember this globally as target *"defectorPirates"*
  - Set country flag *"defector_pirate_country"*
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **yes**
      - Is Boss: **yes**
    - Name: NAME Pirates
    - **Effect:**
      - +500 Set Aggro Range
      - Set Fleet Stance: Aggressive
      - Set Aggro Range Measure From: Self
      - Transfer ownership to: PREV
      - Set fleet flag *"defector_pirate_attack_fleet"*
      - Remember this as target *"defector_pirate_attack_fleet"*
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
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Set Location:**
        - **Target:** event_target:sth_war_defector_location
        - +10 Distance
        - +1 Angle
- **The newly created fleet:**
  - Set Leader: Event Target:DefectorLeader2

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_war.53.a`

### Effects

- Clear Global Event Target: Defector Species
- Set country flag *"sth_war_defector_completed"* (1080 days)
- **Target "defector event ship":**
  - **The leader:**
    - Lose trait: **Rescue Mission**

### Flags set

`sth_war_defector_completed`

## Triggered By (1)

Events that fire this event:

- [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.50.md) (`STH_war.50`) - via option 1 "We have been betrayed!"

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`)
- depth 1: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.46.md) (`STH_war.46`)
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.48.md) (`STH_war.48`)
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.49.md) (`STH_war.49`)
- depth 3: [Mission Complete](https://www.stnewhorizons.org/ai/events/STH_war.54.md) (`STH_war.54`)
- depth 3: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.47.md) (`STH_war.47`)
- depth 4: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.45.md) (`STH_war.45`)
- depth 4: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.50.md) (`STH_war.50`)
- depth 5: [The ship has been sabotaged](https://www.stnewhorizons.org/ai/events/STH_war.51.md) (`STH_war.51`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.52.md) (`STH_war.52`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.53.md) (`STH_war.53`) <- **this event**

## Flags set by this event

`defector_pirate_attack_fleet`, `defector_pirate_country`, `sth_event_country`, `sth_war_defector_completed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
