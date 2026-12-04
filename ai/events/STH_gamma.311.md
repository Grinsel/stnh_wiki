# Children of Time

- **Type:** Event
- **ID:** `STH_gamma.311`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.311](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.311)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Children of Time (text key `STH_gamma.311.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_childrenOfTime` ([image](https://www.stnewhorizons.org/pictures/childrenOfTime.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

As the ship approaches the planet the ship is hit by a quantum energy barrier which causes the ship to shutter violently and damages the inertial dampers and the gyromagnetic stabilizers meaning that the ship will be unable to leave orbit for a few days.

Scanning the planet the crew pick up \[Root.GetSpeciesName\] life signs on the planet below!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (1)

1. Investigate the planet.

## Option 1 of 1: Investigate the planet.

Button text key: `STH_gamma.310.a`

### Effects

- Trigger event [STH_gamma.312](https://www.stnewhorizons.org/ai/events/STH_gamma.312.md) (random delay up to 10 days)

### Triggers events

- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.312.md) (`STH_gamma.312`)

## Triggered By (1)

Events that fire this event:

- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.310.md) (`STH_gamma.310`) - via option 1 "Investigate the planet."

## Triggers (1)

Events this event fires:

- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.312.md) (`STH_gamma.312`) - from option 1

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [`STH_gamma.301`](https://www.stnewhorizons.org/ai/events/STH_gamma.301.md)
- depth 4: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.310.md) (`STH_gamma.310`)
- depth 5: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.311.md) (`STH_gamma.311`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
