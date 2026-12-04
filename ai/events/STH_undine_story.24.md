# Victory

- **Type:** Event
- **ID:** `STH_undine_story.24`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.24](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Victory (text key `STH_undine_story.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undinePlanetKiller` ([image](https://www.stnewhorizons.org/pictures/undinePlanetKiller.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

The Andine were able to wield some impressive technology against us, ships and weapons that would benefit our evolution. Now that they have been defeated we should send a team to their world to harvest what is ours by right of conquest. What is clear is that we are now the true and undisputed masters of fluidic space.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_civil_war"* is set
- Country flag *"undine_vanguard"* is set
- **From:**
  - Country flag *"andine_illuminatus"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"undine_civil_war_over"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Undine Rebel Planet
  - Remember this as target *"undine_rebel_planet"*

## Options (1)

1. Send in the investigating units.

## Option 1 of 1: Send in the investigating units.

Button text key: `STH_undine_story.24.a`

### Effects

- **Enable special project:**
  - Name: Sack the Andine homeworld
  - Location: Event Target:Undine Rebel Planet
- **Add Event Chain Counter:**
  - Event Chain: Master Of The Fluidic Chain
  - Counter: Mastery Items Achieved
  - `amount = 1`
- ***Behind the scenes:***
  - Trigger event [STH_undine_story.2006](https://www.stnewhorizons.org/ai/events/STH_undine_story.2006.md) after 800 days (random delay up to 50 days)

### Triggers events

- [Gomtuu defeated](https://www.stnewhorizons.org/ai/events/STH_undine_story.2006.md) (`STH_undine_story.2006`)

## Triggered By (1)

Events that fire this event:

- [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Gomtuu defeated](https://www.stnewhorizons.org/ai/events/STH_undine_story.2006.md) (`STH_undine_story.2006`) - from option 1

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.24.md) (`STH_undine_story.24`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `master_of_the_fluidic_chain`

- **Title:** none in the data
- **Counters:** `mastery_objects_gained` (goal 4)
- **Picture:** `sth_GFX_evt_undineThreat`
- **Source file:** `STH_undine_event_chains.txt`
- **Other events referring to it (10):** [Parasitic Lifeforms detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) (`STH_undine_story.2`), [`STH_undine_story.3`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3.md), [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`), [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`), [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`), [No trace of the Andine found](https://www.stnewhorizons.org/ai/events/STH_undine_story.33.md) (`STH_undine_story.33`), [Ancient Relic Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.34.md) (`STH_undine_story.34`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)

## Flags set by this event

`undine_civil_war_over`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
