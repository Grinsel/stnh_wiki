# The Undine Rifts

- **Type:** Event
- **ID:** `STH_undine_mechanics.5001`
- **Listed in:** [Events > STH_undine_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-undine-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.5001](https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.5001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_mechanics` (faction: species_8472, category: misc, 14 events)
- **Title:** The Undine Rifts (text key `STH_caretaker.215.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_undinePlanetKiller` ([image](https://www.stnewhorizons.org/pictures/undinePlanetKiller.webp))
- **Source file:** `STH_undine_mechanics_events.txt`

## Description

Following our efforts to repel the Undine threat and the destruction of their invasion fleets, our scientists believe with a little research they can permanently close the rifts into our space and rid the threat of the Undine from our borders.

## Trigger Conditions

The event can only fire if:

- **Any Owned Megastructure:**
  - Is Megastructure Type: Fluidic Rift Generator OR Is Megastructure Type: Fluidic Rift Gateway

## Options (2)

1. The rifts are an opportunity, leave them open.
2. They must be closed.

## Option 1 of 2: The rifts are an opportunity, leave them open.

Button text key: `STH_caretaker.215.a`

## Option 2 of 2: They must be closed.

Button text key: `STH_caretaker.215.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 300
- Has Minerals: Amount: at least 150
- Has Engineering Research: Amount: at least 500

### Effects

- Gain Energy Credits -300, Minerals -150, Engineering Research -500
- Trigger event [STH_undine_mechanics.5002](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.5002.md) after 60 days (random delay up to 5 days)

### Triggers events

- [The Undine Rifts](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.5002.md) (`STH_undine_mechanics.5002`)

## Triggered By (1)

Events that fire this event:

- [`STH_undine_mechanics.5000`](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.5000.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The Undine Rifts](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.5002.md) (`STH_undine_mechanics.5002`) - from option 2

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_undine_mechanics.5000`](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.5000.md)
- depth 5: [The Undine Rifts](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.5001.md) (`STH_undine_mechanics.5001`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
