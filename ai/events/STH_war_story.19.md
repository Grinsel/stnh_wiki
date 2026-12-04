# Inside the Drone

- **Type:** Event
- **ID:** `STH_war_story.19`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.19](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.19)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Inside the Drone (text key `STH_war_story.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_drone_interior` ([image](https://www.stnewhorizons.org/pictures/romulan_drone_interior.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Suddenly the door to the engineering alcove slams shut trapping \[earth_rom_unity_attack_drone.GetName\] inside. The plasma conduits inside the room begin to come to life, flooding the room with potentially lethal radiation... A voice crackles over the ship's intercom, Intruders, we give you a simple choice, restore our access to the ship or your officer dies, you have five minutes.

The choice appears simple, restore the ship's power or let their Captain die.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"romulan_drone_ship"*
- **The leader:**
  - +5 Add Experience

## Options (2)

1. Sacrifice the Leader.
2. Restore power.

## Option 1 of 2: Sacrifice the Leader.

Button text key: `STH_war_story.19.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_war_story.20](https://www.stnewhorizons.org/ai/events/STH_war_story.20.md)

### Triggers events

- [They sacrifice their leader](https://www.stnewhorizons.org/ai/events/STH_war_story.20.md) (`STH_war_story.20`)

## Option 2 of 2: Restore power.

Button text key: `STH_war_story.19.b`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_war_story.21](https://www.stnewhorizons.org/ai/events/STH_war_story.21.md)

### Triggers events

- [Power restored to the Drone](https://www.stnewhorizons.org/ai/events/STH_war_story.21.md) (`STH_war_story.21`)

## Triggered By (1)

Events that fire this event:

- [Intruders onboard](https://www.stnewhorizons.org/ai/events/STH_war_story.18.md) (`STH_war_story.18`) - via option 1 "Issue the threat."

## Triggers (2)

Events this event fires:

- [They sacrifice their leader](https://www.stnewhorizons.org/ai/events/STH_war_story.20.md) (`STH_war_story.20`) - from option 1
- [Power restored to the Drone](https://www.stnewhorizons.org/ai/events/STH_war_story.21.md) (`STH_war_story.21`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 14: [Inside the Drone](https://www.stnewhorizons.org/ai/events/STH_war_story.19.md) (`STH_war_story.19`) <- **this event**

## Flags set by this event

`romulan_drone_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
