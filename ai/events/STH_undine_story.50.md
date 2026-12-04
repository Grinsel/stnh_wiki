# Fluidic Rift Detected

- **Type:** Event
- **ID:** `STH_undine_story.50`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.50](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Fluidic Rift Detected (text key `STH_undine_story.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgExplosion` ([image](https://www.stnewhorizons.org/pictures/borg_explosion.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], we have detected an unusual ripples in the fluidic currents coming from \[fluidic_breach_1.GetName\]. Our bio-scientists suspect this could be a breach in the fluidic barrior, but are unclear what could have caused such an occurance. We must investigate immediately.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Not:** Global flag *"borg_the_weak_shall_perish_chain"* is set
- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- End event chain: *"master_of_the_fluidic_chain"*
- **Begin event chain:**
  - Event Chain: The Weak Shall Perish Chain
- **Pick a random system:**
  - **Where:**
    - **Not:** Star flag *"fluidic_space_home"* is set
    - Star flag *"fluidic_space"* is set
  - Remember this globally as target *"fluidic_breach_1"*
  - Set star flag *"fluidic_breach_1"*
- **Create Ambient Object:**
  - Type: Mysterious wreckage from another space
  - Location: Event Target:Fluidic Breach 1
- **Last Created Ambient Object:**
  - Remember this globally as target *"sth_fluidic_wreckage"*
  - Set Ambient Object Flag: Fluidic Breach 1
- **Create Ambient Object:**
  - Type: Sth Generic Debris
  - Location: Event Target:Sth Fluidic Wreckage
- **Create Ambient Object:**
  - Type: Sth Generic Debris
  - Location: Event Target:Sth Fluidic Wreckage

## Options (1)

1. Dispatch a bioship.

## Option 1 of 1: Dispatch a bioship.

Button text key: `STH_undine_story.50.a`

### Effects

- Set country flag *"borg_fluidic_war_started"*
- Set global flag *"borg_the_weak_shall_perish_chain"*
- **Enable special project:**
  - Name: Investigate Fluidic Rift
  - Location: Event Target:Sth Fluidic Wreckage
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_borg_collective"* is set
    - Trigger event [STH_undine_story.80](https://www.stnewhorizons.org/ai/events/STH_undine_story.80.md) after 250 days (random delay up to 30 days)

### Triggers events

- [`STH_undine_story.80`](https://www.stnewhorizons.org/ai/events/STH_undine_story.80.md)

### Flags set

`borg_fluidic_war_started`, `borg_the_weak_shall_perish_chain`

## Triggered By (1)

Events that fire this event:

- [Strange readings detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.999.md) (`STH_undine_story.999`) - via option 1 "This could be a concern."

## Triggers (1)

Events this event fires:

- [`STH_undine_story.80`](https://www.stnewhorizons.org/ai/events/STH_undine_story.80.md) - from option 1

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Strange readings detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.999.md) (`STH_undine_story.999`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Strange readings detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.999.md) (`STH_undine_story.999`)
- depth 1: [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`) <- **this event**
- depth 2: [`STH_undine_story.80`](https://www.stnewhorizons.org/ai/events/STH_undine_story.80.md)
- depth 3: [New Assimilation Target](https://www.stnewhorizons.org/ai/events/STH_undine_story.81.md) (`STH_undine_story.81`)
- depth 4: [Invasion Fleet Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.82.md) (`STH_undine_story.82`)
- depth 4: [`STH_undine_story.83`](https://www.stnewhorizons.org/ai/events/STH_undine_story.83.md)
- depth 3: [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)
- depth 5: [`STH_undine_story.84`](https://www.stnewhorizons.org/ai/events/STH_undine_story.84.md)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `master_of_the_fluidic_chain`

- **Title:** none in the data
- **Counters:** `mastery_objects_gained` (goal 4)
- **Picture:** `sth_GFX_evt_undineThreat`
- **Source file:** `STH_undine_event_chains.txt`
- **Other events referring to it (10):** [Parasitic Lifeforms detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) (`STH_undine_story.2`), [`STH_undine_story.3`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3.md), [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.24.md) (`STH_undine_story.24`), [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`), [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`), [No trace of the Andine found](https://www.stnewhorizons.org/ai/events/STH_undine_story.33.md) (`STH_undine_story.33`), [Ancient Relic Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.34.md) (`STH_undine_story.34`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)

### `the_weak_shall_perish_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_undineThreat`
- **Source file:** `STH_undine_event_chains.txt`
- **Other events referring to it (5):** [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.73.md) (`STH_undine_story.73`), [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.74.md) (`STH_undine_story.74`), [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.75.md) (`STH_undine_story.75`), [System Captured](https://www.stnewhorizons.org/ai/events/STH_undine_story.76.md) (`STH_undine_story.76`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)

## Flags set by this event

`borg_fluidic_war_started`, `borg_the_weak_shall_perish_chain`, `fluidic_breach_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
