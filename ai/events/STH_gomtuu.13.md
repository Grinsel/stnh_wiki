# The Pirates Attack

- **Type:** Event
- **ID:** `STH_gomtuu.13`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.13](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** The Pirates Attack (text key `STH_gomtuu.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

The Pirates attack, but do not seem concerned about what their target is, what is clear is that they must be defeated before we can resume our conversation with Gomtuu.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "Gomtuu nau pirates2" exists
  - Target "gomtuu country" exists
- **Then do:**
  - **Target "Gomtuu nau pirates2":**
    - **Set Faction Hostility:**
      - Become hostile towards yes
    - **Set Faction Hostility:**
      - **Target:** event_target:gomtuu_country
      - Become hostile towards yes
  - **Target "gomtuu country":**
    - **Set Faction Hostility:**
      - **Target:** event_target:Gomtuu_nau_pirates2
      - Become hostile towards yes
- **If the following is true:**
  - Target "gomtuu pirate attack fleet" exists
  - Target "gomtuu fleet" exists
- **Then do:**
  - **Target "gomtuu pirate attack fleet":**
    - Set Fleet Stance: Aggressive
    - Set Aggro Range Measure From: Self
    - +500 Set Aggro Range
    - **Auto Follow Fleet:**
      - **Target:** event_target:gomtuu_fleet
      - Attack Fleet: **yes**
  - **Target "gomtuu fleet":**
    - Set Fleet Stance: Aggressive
    - Set Aggro Range Measure From: Self
    - +500 Set Aggro Range

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_gomtuu.13.a`

## Triggered By (1)

Events that fire this event:

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_gomtuu.12.md) (`STH_gomtuu.12`) - via option 1 "No chance.", option 3 "We defend the injured."

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_gomtuu.10.md) (`STH_gomtuu.10`)
- depth 3: [Pirates spotted](https://www.stnewhorizons.org/ai/events/STH_gomtuu.11.md) (`STH_gomtuu.11`)
- depth 4: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_gomtuu.12.md) (`STH_gomtuu.12`)
- depth 5: [The Pirates Attack](https://www.stnewhorizons.org/ai/events/STH_gomtuu.13.md) (`STH_gomtuu.13`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
