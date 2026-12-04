# Escape

- **Type:** Event
- **ID:** `STH_war_story.25`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.25](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.25)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Escape (text key `STH_war_story.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

As the boarding party rush to get into their EV suits sounds of explosions echo throughout the ship as a cascade of explosions rings out spelling the end of the drone vessel.

The away team reach an airlock and with the data they managed to get clear of the ship before it is destroyed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"romulan_drone_ship"*
- **The leader:**
  - +45 Add Experience

## Options (1)

1. Adrift in space.

## Option 1 of 1: Adrift in space.

Button text key: `STH_war_story.25.a`

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- **The owner:**
  - Set country flag *"earth_romulan_war_evidence_1"*
  - **Medium Scaling Research Reward:**
    - Research Type: Society Research
  - Small Scaling Unity Reward: **yes**
  - Trigger event [STH_war_story.26](https://www.stnewhorizons.org/ai/events/STH_war_story.26.md) after 3 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_war_story.27](https://www.stnewhorizons.org/ai/events/STH_war_story.27.md)

### Triggers events

- [Drones destroyed](https://www.stnewhorizons.org/ai/events/STH_war_story.26.md) (`STH_war_story.26`)
- [Drones destroyed](https://www.stnewhorizons.org/ai/events/STH_war_story.27.md) (`STH_war_story.27`)

### Flags set

`earth_romulan_war_evidence_1`

## Triggered By (1)

Events that fire this event:

- [Captain freed](https://www.stnewhorizons.org/ai/events/STH_war_story.24.md) (`STH_war_story.24`) - via option 1 "We must get off this ship."

## Triggers (2)

Events this event fires:

- [Drones destroyed](https://www.stnewhorizons.org/ai/events/STH_war_story.26.md) (`STH_war_story.26`) - from option 1
- [Drones destroyed](https://www.stnewhorizons.org/ai/events/STH_war_story.27.md) (`STH_war_story.27`) - from option 1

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
- depth 11: [Drones destroyed](https://www.stnewhorizons.org/ai/events/STH_war_story.26.md) (`STH_war_story.26`)
- depth 12: [Escape](https://www.stnewhorizons.org/ai/events/STH_war_story.25.md) (`STH_war_story.25`) <- **this event**

## Flags set by this event

`earth_romulan_war_evidence_1`, `romulan_drone_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
