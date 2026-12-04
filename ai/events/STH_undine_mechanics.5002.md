# The Undine Rifts

- **Type:** Event
- **ID:** `STH_undine_mechanics.5002`
- **Listed in:** [Events > STH_undine_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-undine-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.5002](https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.5002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_mechanics` (faction: species_8472, category: misc, 14 events)
- **Title:** The Undine Rifts (text key `STH_caretaker.216.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undinePlanetKiller` ([image](https://www.stnewhorizons.org/pictures/undinePlanetKiller.webp))
- **Source file:** `STH_undine_mechanics_events.txt`

## Description

Our scientists believe a concentrated burst of tetryon radiation should be enough to destablise the rifts and close them for good, cutting off our access to Fluidic space and preventing further incursions from the Undine.

## Options (2)

1. Leave them.
2. Close them!

## Option 1 of 2: Leave them.

Button text key: `STH_caretaker.216.a`

## Option 2 of 2: Close them!

Button text key: `STH_caretaker.216.b`

### Effects

- **Every Owned Megastructure:**
  - **Where:**
    - Is Megastructure Type: Fluidic Rift Generator OR Is Megastructure Type: Fluidic Rift Gateway
  - Remove Megastructure: THIS

## Triggered By (1)

Events that fire this event:

- [The Undine Rifts](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.5001.md) (`STH_undine_mechanics.5001`) - via option 2 "They must be closed."

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_undine_mechanics.5000`](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.5000.md)
- depth 5: [The Undine Rifts](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.5001.md) (`STH_undine_mechanics.5001`)
- depth 6: [The Undine Rifts](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.5002.md) (`STH_undine_mechanics.5002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
