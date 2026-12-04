# corrupted Units

- **Type:** Event
- **ID:** `pirate.61`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.61](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.61)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** corrupted Units (text key `pirate.61.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pirate_system`
- **Picture:** `sth_GFX_evt_jemHadarFighter1` ([image](https://www.stnewhorizons.org/pictures/jemHadarFighter1.webp))
- **Source file:** `pirate_events.txt`

## Description

An entire battalion of Jem'Hadar soldiers have defected and begun open rebellion against the \[Root.GetName\]. Still dependent on Ketracel White, the rebels strike at orbital stations in order to secure new caches of the drug to sustain them.

The genetic lines of the rebellious Jem'Hadar have been isolated and removed from all breeding facilities, whilst the Vorta overseeing the worst affected facilities have been terminated.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The capital planet:**
  - **The star system:**
    - Remember this as target *"capital_system"*
- **Owner Species:**
  - Remember this as target *"owner_species"*
- Create Rogue Jem Hadar Country: **yes**
- Create Pirate Fleet: **yes**

## Options (1)

1. They must be dealt with.

## Option 1 of 1: They must be dealt with.

Button text key: `pirate.50.a`

## Triggered By (1)

Events that fire this event:

- [`pirate.60`](https://www.stnewhorizons.org/ai/events/pirate.60.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`pirate.60`](https://www.stnewhorizons.org/ai/events/pirate.60.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`pirate.60`](https://www.stnewhorizons.org/ai/events/pirate.60.md)
- depth 1: [corrupted Units](https://www.stnewhorizons.org/ai/events/pirate.61.md) (`pirate.61`) <- **this event**
- depth 1: [Alien Pirates](https://www.stnewhorizons.org/ai/events/pirate.62.md) (`pirate.62`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
