# Diplomatic Convoy under siege

- **Type:** Event
- **ID:** `STH_militaryship.252`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.252](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.252)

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
  - Name: Rebel Fleet
  - **Effect:**
    - +100 Set Aggro Range
    - Set Fleet Stance: Aggressive
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: Target "mercs rebel country"
    - Set fleet flag *"mercs_rebel_fleet"*
    - Remember this as target *"mercs_rebel_pirates"*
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
    - **Target:** event_target:militarymission_escort_target2
    - +100 Distance
    - Angle:

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_distress_call_event.4000.a`

## Triggered By (1)

Events that fire this event:

- [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.115.md) (`STH_militaryship.115`) - via option 1 "Fantastic."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.115.md) (`STH_militaryship.115`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.115.md) (`STH_militaryship.115`)
- depth 1: [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.116.md) (`STH_militaryship.116`)
- depth 1: [Diplomatic Convoy under siege](https://www.stnewhorizons.org/ai/events/STH_militaryship.252.md) (`STH_militaryship.252`) <- **this event**
- depth 2: [Diplomat Escort - Mission completed!](https://www.stnewhorizons.org/ai/events/STH_militaryship.117.md) (`STH_militaryship.117`)
- depth 2: [Diplomat Escort - Total Failure!](https://www.stnewhorizons.org/ai/events/STH_militaryship.119.md) (`STH_militaryship.119`)

## Flags set by this event

`distress_call_ambushed`, `mercs_rebel_country`, `mercs_rebel_fleet`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
