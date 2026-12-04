# System Defended

- **Type:** Event
- **ID:** `STH_war_story.12`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.12](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** System Defended (text key `STH_war_story.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_drone` ([image](https://www.stnewhorizons.org/pictures/romulan_drone.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

The combined efforts of our fleet and our hosts have managed to repel the attack on our allies, it is clear from the manner in which the ships operate and our ability to account for all our ships, these ships cannot be part of our fleet.

With the fleet in retreat \[earth_rom_unity_attack_drone.GetName\] spots something unusual, one of the ships appears to shimmer and revert back into a small green vessel covered in what appears to be a series of antennae.

With its shields down, there is no better chance to send in a strike team and find out who is behind these attacks!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_earth_war_fake_country2"* is set
  - Destroy country: yes
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"earth_rom_unity_attack_2_leader"* is set
  - Remember this as target *"earth_rom_unity_attack_2_leader_backup"*
- **FromFrom:**
  - **If the following is true:**
    - **Not:** The leader exists
  - **Then do:**
    - Assign leader: Target "earth rom unity attack 2 leader backup"
    - **The leader:**
      - Remember this globally as target *"earth_rom_unity_attack_drone"*
  - **Otherwise:**
    - **The leader:**
      - Remember this globally as target *"earth_rom_unity_attack_drone"*

## Options (1)

1. Send in a team.

## Option 1 of 1: Send in a team.

Button text key: `STH_war_story.12.a`

### Effects

- Set global flag *"earth_rom_unity_attack_2_complete"*
- **If the following is true:**
  - Target "earth rom unity attack 2 ship" exists
- **Then do:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"earth_rom_unity_attack_2_ship"* is set
    - Trigger event [STH_war_story.15](https://www.stnewhorizons.org/ai/events/STH_war_story.15.md) after 1 days
- **Otherwise:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship class is **Military Ship**
      - The leader exists
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `add = 100`
        - Is Fleet Idle: **yes**
    - Trigger event [STH_war_story.15](https://www.stnewhorizons.org/ai/events/STH_war_story.15.md) after 1 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_war_story.14](https://www.stnewhorizons.org/ai/events/STH_war_story.14.md) after 4 days

### Triggers events

- [Drone Ship Boarded](https://www.stnewhorizons.org/ai/events/STH_war_story.14.md) (`STH_war_story.14`)
- [Inside the Drone](https://www.stnewhorizons.org/ai/events/STH_war_story.15.md) (`STH_war_story.15`)

### Flags set

`earth_rom_unity_attack_2_complete`

## Triggered By (1)

Events that fire this event:

- [`STH_war_story.999`](https://www.stnewhorizons.org/ai/events/STH_war_story.999.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Drone Ship Boarded](https://www.stnewhorizons.org/ai/events/STH_war_story.14.md) (`STH_war_story.14`) - from option 1
- [Inside the Drone](https://www.stnewhorizons.org/ai/events/STH_war_story.15.md) (`STH_war_story.15`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 19.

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
- depth 19: [System Defended](https://www.stnewhorizons.org/ai/events/STH_war_story.12.md) (`STH_war_story.12`) <- **this event**

## Flags set by this event

`earth_rom_unity_attack_2_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
