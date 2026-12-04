# Distress call from \[event_target:rom_earth_war_unity_ship_1.GetName\]

- **Type:** Event
- **ID:** `STH_war_story.3`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.3](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Distress call from \[event_target:rom_earth_war_unity_ship_1.GetName\] (text key `STH_war_story.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_earth_war1` ([image](https://www.stnewhorizons.org/pictures/romulan_earth_war_1.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

We are receiving a distress call from \[event_target:rom_earth_war_unity_ship_1.GetName\], the ship appears to have been attacked whilst on a routine mission. At this stage we have no view of who carried out this attack, we must first secure our ship and ensure our people are ok

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Construction Ship** OR Ship class is **Science Ship**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 100`
      - **The star system:**
        - Is Capital System: **no**
    - **Modifier:**
      - `add = 100`
      - Is Fleet Idle: **yes**
  - Remember this globally as target *"rom_earth_war_unity_ship_1"*
  - Set ship flag *"rom_earth_war_unity_ship_1"*
  - **The fleet:**
    - Set Event Locked: **yes**
  - +0.95 Reduce Hp Percent

## Options (1)

1. Send Rescue.

## Option 1 of 1: Send Rescue.

Button text key: `STH_war_story.3.a`

### Effects

- **Enable special project:**
  - Name: Ship Attacked
  - Location: Event Target:Rom Earth War Unity Ship 1
- Set country flag *"rom_earth_war_unity_country"*
- Set country flag *"romulan_earth_war_earth"*

### Flags set

`rom_earth_war_unity_country`, `romulan_earth_war_earth`

## Triggered By (1)

Events that fire this event:

- [Threats to Romulus](https://www.stnewhorizons.org/ai/events/STH_war_story.2.md) (`STH_war_story.2`) - via option 3 "You may proceed."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 18.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- depth 11: [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md)
- depth 12: [`STH_babel.31`](https://www.stnewhorizons.org/ai/events/STH_babel.31.md)
- depth 13: [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md)
- depth 14: [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`)
- depth 15: [`STH_babel.12`](https://www.stnewhorizons.org/ai/events/STH_babel.12.md)
- depth 16: [`STH_war_story.1`](https://www.stnewhorizons.org/ai/events/STH_war_story.1.md)
- depth 17: [Threats to Romulus](https://www.stnewhorizons.org/ai/events/STH_war_story.2.md) (`STH_war_story.2`)
- depth 18: [Distress call from \[event_target:rom_earth_war_unity_ship_1.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.3.md) (`STH_war_story.3`) <- **this event**

## Flags set by this event

`rom_earth_war_unity_country`, `rom_earth_war_unity_ship_1`, `romulan_earth_war_earth`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
