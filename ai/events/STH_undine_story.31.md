# Under Attack!

- **Type:** Event
- **ID:** `STH_undine_story.31`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.31](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Under Attack! (text key `STH_undine_story.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undinePlanet1` ([image](https://www.stnewhorizons.org/pictures/undine.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our investigations into the location of the Andine appears to have triggered a response from our long lost kin. They have correctly perceived us as a threat and have launched a preemptive strike against our systems.

We must prepare our defences.

**Condition** (this text is used if):

- **Not:** Country flag *"andine_ignored"* is set

## Description variant 2 of 2

It appears we were foolish to ignore the Andine threat, it seems those cowards have launched a sneak attack against our hives. However in doing so the fools have revealed the location of their homeworld.

**Condition** (this text is used if):

- Country flag *"andine_ignored"* is set

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"undine_rebels_2"*
- Remove country flag *"undine_rebels_1"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space_11"* is set
  - Remember this as target *"undine_rebel_system"*

## Options (1)

1. Prepare our defences.

## Option 1 of 1: Prepare our defences.

Button text key: `STH_undine_story.31.a`

### Effects

- **Add Event Chain Counter:**
  - Event Chain: Master Of The Fluidic Chain
  - Counter: Mastery Items Achieved
  - `amount = 1`
- Trigger event [STH_undine_story.32](https://www.stnewhorizons.org/ai/events/STH_undine_story.32.md) after 5 days (random delay up to 2 days)
- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space_1"* is set
  - **Add Hyperlane:**
    - From: THIS
    - To: Event Target:Undine Rebel System

### Triggers events

- [`STH_undine_story.32`](https://www.stnewhorizons.org/ai/events/STH_undine_story.32.md)

## Triggered By (2)

Events that fire this event:

- [Ancient Undine Temple](https://www.stnewhorizons.org/ai/events/STH_undine_story.20.md) (`STH_undine_story.20`) - via option 2 "Decline the investigation."
- [Incoming message](https://www.stnewhorizons.org/ai/events/STH_undine_story.22.md) (`STH_undine_story.22`) - via option 4 "Now we declare war!"

## Triggers (1)

Events this event fires:

- [`STH_undine_story.32`](https://www.stnewhorizons.org/ai/events/STH_undine_story.32.md) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Ancient Undine Temple](https://www.stnewhorizons.org/ai/events/STH_undine_story.20.md) (`STH_undine_story.20`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ancient Undine Temple](https://www.stnewhorizons.org/ai/events/STH_undine_story.20.md) (`STH_undine_story.20`)
- depth 1: [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`) <- **this event**
- depth 2: [`STH_undine_story.32`](https://www.stnewhorizons.org/ai/events/STH_undine_story.32.md)
- depth 2: [Incoming message](https://www.stnewhorizons.org/ai/events/STH_undine_story.22.md) (`STH_undine_story.22`)
- depth 3: [Andine homeworld located](https://www.stnewhorizons.org/ai/events/STH_undine_story.21.md) (`STH_undine_story.21`)
- depth 3: [Undine Civil War](https://www.stnewhorizons.org/ai/events/STH_undine_story.23.md) (`STH_undine_story.23`)
- depth 3: [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `master_of_the_fluidic_chain`

- **Title:** none in the data
- **Counters:** `mastery_objects_gained` (goal 4)
- **Picture:** `sth_GFX_evt_undineThreat`
- **Source file:** `STH_undine_event_chains.txt`
- **Other events referring to it (10):** [Parasitic Lifeforms detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) (`STH_undine_story.2`), [`STH_undine_story.3`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3.md), [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.24.md) (`STH_undine_story.24`), [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`), [No trace of the Andine found](https://www.stnewhorizons.org/ai/events/STH_undine_story.33.md) (`STH_undine_story.33`), [Ancient Relic Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.34.md) (`STH_undine_story.34`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)

## Flags set by this event

`undine_rebels_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
