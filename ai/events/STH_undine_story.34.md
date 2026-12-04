# Ancient Relic Found

- **Type:** Event
- **ID:** `STH_undine_story.34`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.34](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.34)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Ancient Relic Found (text key `STH_undine_story.34.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undinePlanet1` ([image](https://www.stnewhorizons.org/pictures/undine.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

One of our long lost ancient data nodes has been uncovered amongst the spawning points on the enemy homeworld. Clearly stolen from our homeworld when they fled, these data nodes contain the genetic key to spawn powerful new ships. This is truly a fantastic find.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"masters_of_the_fluidic"*

## Options (1)

1. Stimulate Bio-Pod.

## Option 1 of 1: Stimulate Bio-Pod.

Button text key: `STH_undine_story.35.a`

### Effects

- Add Relic: Undine Bio-Data Packet
- End event chain: *"master_of_the_fluidic_chain"*
- Add Research Option: Home among the Solid

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `master_of_the_fluidic_chain`

- **Title:** none in the data
- **Counters:** `mastery_objects_gained` (goal 4)
- **Picture:** `sth_GFX_evt_undineThreat`
- **Source file:** `STH_undine_event_chains.txt`
- **Other events referring to it (10):** [Parasitic Lifeforms detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) (`STH_undine_story.2`), [`STH_undine_story.3`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3.md), [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.24.md) (`STH_undine_story.24`), [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`), [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`), [No trace of the Andine found](https://www.stnewhorizons.org/ai/events/STH_undine_story.33.md) (`STH_undine_story.33`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)

## Flags set by this event

`masters_of_the_fluidic`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
