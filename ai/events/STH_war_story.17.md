# Inside the Drone

- **Type:** Event
- **ID:** `STH_war_story.17`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.17](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.17)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Inside the Drone (text key `STH_war_story.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_drone_interior` ([image](https://www.stnewhorizons.org/pictures/romulan_drone_interior.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

The team successfully makes their way to what appears to be the vessel's control room, noting that the power conduits and data nodes all terminate at a central control console. Leading off from this is what appears to be an engineering station behind an access door. \[earth_rom_unity_attack_drone.GetName\] heads through the access door, if they can disable the ship's warp drive and download the data core the mysteries of this alien ship could be revealed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"romulan_drone_ship"*
- **The leader:**
  - +5 Add Experience

## Options (1)

1. Disable the ship.

## Option 1 of 1: Disable the ship.

Button text key: `STH_war_story.17.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_war_story.18](https://www.stnewhorizons.org/ai/events/STH_war_story.18.md)

### Triggers events

- [Intruders onboard](https://www.stnewhorizons.org/ai/events/STH_war_story.18.md) (`STH_war_story.18`)

## Triggered By (1)

Events that fire this event:

- [Intruders onboard](https://www.stnewhorizons.org/ai/events/STH_war_story.16.md) (`STH_war_story.16`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [Intruders onboard](https://www.stnewhorizons.org/ai/events/STH_war_story.18.md) (`STH_war_story.18`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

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
- depth 10: [`STH_babel.1`](https://www.stnewhorizons.org/ai/events/STH_babel.1.md)
- depth 11: [Drones destroyed](https://www.stnewhorizons.org/ai/events/STH_war_story.23.md) (`STH_war_story.23`)
- depth 12: [Drones engines overload](https://www.stnewhorizons.org/ai/events/STH_war_story.22.md) (`STH_war_story.22`)
- depth 13: [They sacrifice their leader](https://www.stnewhorizons.org/ai/events/STH_war_story.20.md) (`STH_war_story.20`)
- depth 14: [Inside the Drone](https://www.stnewhorizons.org/ai/events/STH_war_story.19.md) (`STH_war_story.19`)
- depth 15: [Intruders onboard](https://www.stnewhorizons.org/ai/events/STH_war_story.18.md) (`STH_war_story.18`)
- depth 16: [Inside the Drone](https://www.stnewhorizons.org/ai/events/STH_war_story.17.md) (`STH_war_story.17`) <- **this event**

## Flags set by this event

`romulan_drone_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
