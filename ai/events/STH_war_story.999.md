# STH_war_story.999

- **Type:** Event
- **ID:** `STH_war_story.999`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.999](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.999)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_war_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"earth_rom_unity_attack_2_complete"* is set
- FROM exists
- **FROM:**
  - Country flag *"romulan_earth_war_fake_country2"* is set
- **FromFromFrom:**
  - Fleet flag *"romulan_earth_war_fake_country_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_earth_war_fake_country2"* is set
  - Destroy country: yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_war_attacked_country"* is set
  - Trigger event [STH_war_story.12](https://www.stnewhorizons.org/ai/events/STH_war_story.12.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [System Defended](https://www.stnewhorizons.org/ai/events/STH_war_story.12.md) (`STH_war_story.12`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 20.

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
- depth 17: [Intruders onboard](https://www.stnewhorizons.org/ai/events/STH_war_story.16.md) (`STH_war_story.16`)
- depth 18: [Inside the Drone](https://www.stnewhorizons.org/ai/events/STH_war_story.15.md) (`STH_war_story.15`)
- depth 19: [System Defended](https://www.stnewhorizons.org/ai/events/STH_war_story.12.md) (`STH_war_story.12`)
- depth 20: [`STH_war_story.999`](https://www.stnewhorizons.org/ai/events/STH_war_story.999.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
