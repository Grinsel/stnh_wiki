# Pirates Sighted!

- **Type:** Event
- **ID:** `pirate.50`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.50](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** Pirates Sighted! (text key `pirate.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pirate_system`
- **Picture:** `GFX_evt_pirates_attacking_cargo` ([image](https://www.stnewhorizons.org/pictures/pirates_attacking_cargo.webp))
- **Source file:** `pirate_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The lawless \[pirate_system.GetName\] system has become a safe haven for an increasing number of pirates, smugglers and various other criminal elements. These outlaws are based beyond the current boundaries of civilized space, but they frequently venture into our systems in search of victims.

## Description variant 2 of 3

A roving band of pirates has settled down in the uninhabited \[pirate_system.GetName\] system, which lies outside of our control. They are using this lawless system as a base from which to raid our space!

## Description variant 3 of 3

\[pirate_system.GetName\], a frontier system close to our space, has recently earned a reputation as a lawless hive of scum and villainy. It has attracted a large number of ne'er-do-wells, and following a recent power struggle, these criminal degenerates are now sufficiently organized to begin launching raids into our space.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The capital planet:**
  - **The star system:**
    - Remember this as target *"capital_system"*
- **Owner Species:**
  - Remember this as target *"owner_species"*
- Remember this as target *"pirate_target"*
- Create Normal Pirate Country: **yes**
- Create Pirate Fleet: **yes**

## Options (1)

1. They must be dealt with.

## Option 1 of 1: They must be dealt with.

Button text key: `pirate.50.a`

## Triggered By (1)

Events that fire this event:

- [`pirate.49`](https://www.stnewhorizons.org/ai/events/pirate.49.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`pirate.49`](https://www.stnewhorizons.org/ai/events/pirate.49.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`pirate.49`](https://www.stnewhorizons.org/ai/events/pirate.49.md)
- depth 1: [Pirates Sighted!](https://www.stnewhorizons.org/ai/events/pirate.50.md) (`pirate.50`) <- **this event**
- depth 1: [`pirate.52`](https://www.stnewhorizons.org/ai/events/pirate.52.md)
- depth 1: [`pirate.55`](https://www.stnewhorizons.org/ai/events/pirate.55.md)
- depth 2: [Rogue Drone Raiding](https://www.stnewhorizons.org/ai/events/pirate.53.md) (`pirate.53`)
- depth 2: [Alien Pirates](https://www.stnewhorizons.org/ai/events/pirate.54.md) (`pirate.54`)
- depth 2: [Corrupted Units](https://www.stnewhorizons.org/ai/events/pirate.56.md) (`pirate.56`)
- depth 2: [Organic Pirates](https://www.stnewhorizons.org/ai/events/pirate.57.md) (`pirate.57`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
