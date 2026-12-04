# Captain freed

- **Type:** Event
- **ID:** `STH_war_story.24`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.24](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.24)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Captain freed (text key `STH_war_story.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_drone_interior` ([image](https://www.stnewhorizons.org/pictures/romulan_drone_interior.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

As the door slowly slides open, the crew help \[earth_rom_unity_attack_drone.GetName\] to their feet, before the Captain can berate them for giving in to their captors, the security chief pushes the Captain to the ground shortly before the console explodes into a shower of sparks. The lights in the command centre immediately go dark.

The crew rush from the bridge.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"romulan_drone_ship"*
- **The leader:**
  - +20 Add Experience

## Options (1)

1. We must get off this ship.

## Option 1 of 1: We must get off this ship.

Button text key: `STH_war_story.24.a`

### Effects

- Trigger event [STH_war_story.25](https://www.stnewhorizons.org/ai/events/STH_war_story.25.md)

### Triggers events

- [Escape](https://www.stnewhorizons.org/ai/events/STH_war_story.25.md) (`STH_war_story.25`)

## Triggered By (1)

Events that fire this event:

- [Power restored to the Drone](https://www.stnewhorizons.org/ai/events/STH_war_story.21.md) (`STH_war_story.21`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [Escape](https://www.stnewhorizons.org/ai/events/STH_war_story.25.md) (`STH_war_story.25`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 11: [Drones destroyed](https://www.stnewhorizons.org/ai/events/STH_war_story.26.md) (`STH_war_story.26`)
- depth 12: [Escape](https://www.stnewhorizons.org/ai/events/STH_war_story.25.md) (`STH_war_story.25`)
- depth 13: [Captain freed](https://www.stnewhorizons.org/ai/events/STH_war_story.24.md) (`STH_war_story.24`) <- **this event**

## Flags set by this event

`romulan_drone_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
