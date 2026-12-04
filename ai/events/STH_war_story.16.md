# Intruders onboard

- **Type:** Event
- **ID:** `STH_war_story.16`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.16](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Intruders onboard (text key `STH_war_story.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_drone` ([image](https://www.stnewhorizons.org/pictures/romulan_drone.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

\[Root.GetRulerTitle\] we have managed to re-establish contact with the damaged drone ship only to find that the Coalition forces have managed to infiltrate the ship. They could track the ship back to us and undo our efforts to destabilise the region.

Our only option is to attempt to isolate the crew and force them to cease their investigations.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"rom_earth_war_unity_country"* is set
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"romulan_drone_ship"* is set
    - Trigger event [STH_war_story.17](https://www.stnewhorizons.org/ai/events/STH_war_story.17.md)

### Triggers events

- [Inside the Drone](https://www.stnewhorizons.org/ai/events/STH_war_story.17.md) (`STH_war_story.17`)

## Triggered By (1)

Events that fire this event:

- [Inside the Drone](https://www.stnewhorizons.org/ai/events/STH_war_story.15.md) (`STH_war_story.15`) - via option 1 "We must stop the ship."

## Triggers (1)

Events this event fires:

- [Inside the Drone](https://www.stnewhorizons.org/ai/events/STH_war_story.17.md) (`STH_war_story.17`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 17.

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
- depth 16: [Inside the Drone](https://www.stnewhorizons.org/ai/events/STH_war_story.17.md) (`STH_war_story.17`)
- depth 17: [Intruders onboard](https://www.stnewhorizons.org/ai/events/STH_war_story.16.md) (`STH_war_story.16`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
