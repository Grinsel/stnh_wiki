# A new ship has been commissioned

- **Type:** Event
- **ID:** `STH_shipyards.301`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.301](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.301)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** A new ship has been commissioned (text key `STH_hero_ship_design.generic.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_battleAI` ([image](https://www.stnewhorizons.org/pictures/battleAI.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

Once in a while a ship leaves drydock ready to weave its destiny amongst the stars. Such a ship has now been commissioned and is ready to make history; a new legend has begun...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new fleet:**
  - **Settings:**
  - Name:
  - **Effect:**
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: ROOT -> Owner
    - **Create a new ship:**
      - Name:
      - Design: Modi'in Class
      - Graphical Culture: In Federation
      - Prefix: **yes**
    - **Set Location:**
      - **Target:** event_target:utopia_planitia_planet
      - +5 Distance
      - +100 Angle

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Sth Advanced Shipyard Finish Construction: **yes**
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Set country flag *"s31ship_complete"*

### Flags set

`s31ship_complete`

## Triggered By (1)

Events that fire this event:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.300.md) (`STH_shipyards.300`) - via option 1 "Section 31 NCIA Class."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.300.md) (`STH_shipyards.300`)
- depth 9: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.301.md) (`STH_shipyards.301`) <- **this event**

## Flags set by this event

`s31ship_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
