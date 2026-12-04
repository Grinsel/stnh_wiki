# Diplomatic Convoy under siege

- **Type:** Event
- **ID:** `STH_militaryship.250`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.250](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.250)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Diplomatic Convoy under siege (text key `STH_militaryship.250.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:diplomatic_target1`
- **Picture:** `sth_GFX_evt_maquisValJean` ([image](https://www.stnewhorizons.org/pictures/maquisValJean.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Our fleet carrying our diplomatic envoys has been ambushed by mercenaries intent on capturing or destroying our ships and taking our diplomats hostage for some unknown group. We must defend our envoys.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"distress_call_ambushed"*
- **Create a new country:**
  - Name: Mercenaries
  - Type: Pirate
  - Name List: PRT1
  - **Effect:**
    - Set country flag *"sth_event_country"*
- **The newly created country:**
  - Set country flag *"mercs_rebel_country"*
  - Remember this as target *"mercs_rebel_country"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Create a new fleet:**
  - **Settings:**
    - Spawn Debris: **yes**
    - Is Boss: **yes**
  - Name: Mercenary Fleet
  - **Effect:**
    - +100 Set Aggro Range
    - Set Fleet Stance: Aggressive
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: Target "mercs rebel country"
    - Set fleet flag *"mercs_rebel_fleet"*
    - Remember this as target *"mercs_rebel_pirates"*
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
      - Design: Yridian Destroyer
    - **Create a new ship:**
      - Name:
      - Design: Yridian Destroyer
    - **Create a new ship:**
      - Name:
      - Design: Yridian Destroyer
    - **Create a new ship:**
      - Name:
      - Design: Yridian Destroyer
    - **Create a new ship:**
      - Name:
      - Design: Miradorn Raider
    - **Create a new ship:**
      - Name:
      - Design: Miradorn Raider
    - **Create a new ship:**
      - Name:
      - Design: Miradorn Raider
    - **Create a new ship:**
      - Name:
      - Design: Miradorn Raider
    - **Create a new ship:**
      - Name:
      - Design: Miradorn Raider
    - **Create a new ship:**
      - Name:
      - Design: Miradorn Raider
    - **Create a new ship:**
      - Name:
      - Design: Amarie Cruiser
    - **Create a new ship:**
      - Name:
      - Design: Amarie Cruiser
- **The newly created fleet:**
  - **Set Location:**
    - **Target:** event_target:militarymission_escort_target1
    - +100 Distance
    - Angle:

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_distress_call_event.4000.a`

## Triggered By (1)

Events that fire this event:

- [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.107.md) (`STH_militaryship.107`) - via option 1 "Set a course for \[militarymission_escort_country2.Capital.GetName\]."

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`)
- depth 1: [`STH_militaryship.105`](https://www.stnewhorizons.org/ai/events/STH_militaryship.105.md)
- depth 2: [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.106.md) (`STH_militaryship.106`)
- depth 3: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.107.md) (`STH_militaryship.107`)
- depth 4: [Diplomatic Convoy under siege](https://www.stnewhorizons.org/ai/events/STH_militaryship.250.md) (`STH_militaryship.250`) <- **this event**

## Flags set by this event

`distress_call_ambushed`, `mercs_rebel_country`, `mercs_rebel_fleet`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
