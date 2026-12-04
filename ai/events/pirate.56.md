# Corrupted Units

- **Type:** Event
- **ID:** `pirate.56`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.56](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.56)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** Corrupted Units (text key `pirate.56.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pirate_system`
- **Picture:** `GFX_evt_pirates_attacking_cargo` ([image](https://www.stnewhorizons.org/pictures/pirates_attacking_cargo.webp))
- **Source file:** `pirate_events.txt`

## Description

A small group of malfunctioning units have separated themselves from the main intelligence of the \[Root.GetName\], and sought refuge in the \[pirate_system.GetName\] system on the periphery of our space. These units have become irredeemably corrupted, and they now use crude spacecraft to raid our space for spare parts and resources.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The capital planet:**
  - **The star system:**
    - Remember this as target *"capital_system"*
- **Owner Species:**
  - Remember this as target *"owner_species"*
- Create Machine Pirate Country: **yes**
- Create Pirate Fleet: **yes**

## Options (1)

1. They must be dealt with.

## Option 1 of 1: They must be dealt with.

Button text key: `pirate.50.a`

## Triggered By (1)

Events that fire this event:

- [`pirate.55`](https://www.stnewhorizons.org/ai/events/pirate.55.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`pirate.49`](https://www.stnewhorizons.org/ai/events/pirate.49.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`pirate.49`](https://www.stnewhorizons.org/ai/events/pirate.49.md)
- depth 1: [Pirates Sighted!](https://www.stnewhorizons.org/ai/events/pirate.50.md) (`pirate.50`)
- depth 1: [`pirate.52`](https://www.stnewhorizons.org/ai/events/pirate.52.md)
- depth 1: [`pirate.55`](https://www.stnewhorizons.org/ai/events/pirate.55.md)
- depth 2: [Rogue Drone Raiding](https://www.stnewhorizons.org/ai/events/pirate.53.md) (`pirate.53`)
- depth 2: [Alien Pirates](https://www.stnewhorizons.org/ai/events/pirate.54.md) (`pirate.54`)
- depth 2: [Corrupted Units](https://www.stnewhorizons.org/ai/events/pirate.56.md) (`pirate.56`) <- **this event**
- depth 2: [Organic Pirates](https://www.stnewhorizons.org/ai/events/pirate.57.md) (`pirate.57`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
