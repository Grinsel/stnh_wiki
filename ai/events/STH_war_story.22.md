# Drones engines overload

- **Type:** Event
- **ID:** `STH_war_story.22`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.22](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.22)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Drones engines overload (text key `STH_war_story.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_drone_interior` ([image](https://www.stnewhorizons.org/pictures/romulan_drone_interior.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

As \[earth_rom_unity_attack_drone.GetName\] breathes their last breath the boarding party takes solace that at least they have captured the drone, suddenly one of the team members notices that whilst their attention was focused on their dying leader the ships masters have managed to gain access to the ship's engines and set them to overload.

In the last few moments before the ship explodes the team are able to transmit a few bits of non-vital information about the craft in the hope their lives were not given in vain.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"romulan_drone_ship"*

## Options (1)

1. The drone explodes.

## Option 1 of 1: The drone explodes.

Button text key: `STH_war_story.22.a`

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- **The owner:**
  - Small Scaling Unity Reward: **yes**
  - Trigger event [STH_war_story.23](https://www.stnewhorizons.org/ai/events/STH_war_story.23.md) after 3 days
- **The leader:**
  - **Kill leader:**
    - Show Notification: **yes**

### Triggers events

- [Drones destroyed](https://www.stnewhorizons.org/ai/events/STH_war_story.23.md) (`STH_war_story.23`)

## Triggered By (1)

Events that fire this event:

- [They sacrifice their leader](https://www.stnewhorizons.org/ai/events/STH_war_story.20.md) (`STH_war_story.20`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [Drones destroyed](https://www.stnewhorizons.org/ai/events/STH_war_story.23.md) (`STH_war_story.23`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 12: [Drones engines overload](https://www.stnewhorizons.org/ai/events/STH_war_story.22.md) (`STH_war_story.22`) <- **this event**

## Flags set by this event

`romulan_drone_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
