# No trace of the Andine found

- **Type:** Event
- **ID:** `STH_undine_story.33`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.33](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.33)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** No trace of the Andine found (text key `STH_undine_story.33.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineCells` ([image](https://www.stnewhorizons.org/pictures/undineCells.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

Our investigators followed through several leads on the location of the Andine, but all leads proved to be dead ends. It seems that the Andine made it away from our homeworld, but were unable to establish a new home. Their flight from our world appears to have been as foolish as believed. The Andine are no more and we can rightfully claim the title as masters of our domain.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- End event chain: *"master_of_the_fluidic_chain"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andine_illuminatus"* is set
  - Destroy country: yes
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Undine Rebel Planet
  - Destroy Colony: **yes**
  - Remove All Buildings: **yes**
- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space_11"* is set
  - Remember this as target *"undine_rebel_system"*
  - Remove star flag *"sealed_system"*
  - Remove star flag *"fluidic_sealed"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space_home"* is set
  - Remember this as target *"undine_home_system"*
  - Remove star flag *"sealed_system"*
  - Remove star flag *"fluidic_sealed"*

## Options (1)

1. Rightful masters of Fluidic Space.

## Option 1 of 1: Rightful masters of Fluidic Space.

Button text key: `STH_undine_story.33.a`

### Effects

- **Add Stored Research:**
  - Type: Physics
  - `amount = 1250`
- **Add Stored Research:**
  - Type: Society
  - `amount = 1250`
- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space_home"* is set
  - **Add Hyperlane:**
    - From: THIS
    - To: Event Target:Undine Rebel System
- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space_11"* is set
  - **Add Hyperlane:**
    - From: THIS
    - To: Event Target:Undine Home System

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `master_of_the_fluidic_chain`

- **Title:** none in the data
- **Counters:** `mastery_objects_gained` (goal 4)
- **Picture:** `sth_GFX_evt_undineThreat`
- **Source file:** `STH_undine_event_chains.txt`
- **Other events referring to it (10):** [Parasitic Lifeforms detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) (`STH_undine_story.2`), [`STH_undine_story.3`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3.md), [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.24.md) (`STH_undine_story.24`), [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`), [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`), [Ancient Relic Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.34.md) (`STH_undine_story.34`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
