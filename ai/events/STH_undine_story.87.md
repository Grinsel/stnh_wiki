# Victory

- **Type:** Event
- **ID:** `STH_undine_story.87`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.87](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.87)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Victory (text key `STH_undine_story.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_undinePlanetKiller` ([image](https://www.stnewhorizons.org/pictures/undinePlanetKiller.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

The Andine were able to wield some impressive technology against us, ships and weapons that would benefit our evolution. Now that they have been defeated we should send a team to their world to harvest what is ours by right of conquest. What is clear is that we are now the true and undisputed masters of fluidic space.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_civil_war"* is set
- Country flag *"undine_civil_war_over"* is set
- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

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
  - Trigger event [STH_undine_story.2000](https://www.stnewhorizons.org/ai/events/STH_undine_story.2000.md) after 650 days (random delay up to 100 days)

### Triggers events

- [Strange Ship sighted](https://www.stnewhorizons.org/ai/events/STH_undine_story.2000.md) (`STH_undine_story.2000`)

## Triggers (1)

Events this event fires:

- [Strange Ship sighted](https://www.stnewhorizons.org/ai/events/STH_undine_story.2000.md) (`STH_undine_story.2000`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`) <- **this event**
- depth 1: [Strange Ship sighted](https://www.stnewhorizons.org/ai/events/STH_undine_story.2000.md) (`STH_undine_story.2000`)
- depth 2: [Strange Ship sighted](https://www.stnewhorizons.org/ai/events/STH_undine_story.2001.md) (`STH_undine_story.2001`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `master_of_the_fluidic_chain`

- **Title:** none in the data
- **Counters:** `mastery_objects_gained` (goal 4)
- **Picture:** `sth_GFX_evt_undineThreat`
- **Source file:** `STH_undine_event_chains.txt`
- **Other events referring to it (10):** [Parasitic Lifeforms detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) (`STH_undine_story.2`), [`STH_undine_story.3`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3.md), [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.24.md) (`STH_undine_story.24`), [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`), [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`), [No trace of the Andine found](https://www.stnewhorizons.org/ai/events/STH_undine_story.33.md) (`STH_undine_story.33`), [Ancient Relic Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.34.md) (`STH_undine_story.34`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
