# STH_undine_story.3

- **Type:** Event
- **ID:** `STH_undine_story.3`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.3](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_undine_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Country flag *"undine_vanguard"* is set
- **FromFromFrom:**
  - Fleet flag *"undine_dwellers_1"* is set OR Fleet flag *"undine_dwellers_2"* is set OR Fleet flag *"undine_dwellers_3"* is set
- **FROM:**
  - Country flag *"fluidic_dwellers"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **FromFromFrom:**
    - Fleet flag *"undine_dwellers_1"* is set
- **Then do:**
  - Set country flag *"undine_dwellers_1_defeated"*
  - **Add Event Chain Counter:**
    - Event Chain: Master Of The Fluidic Chain
    - Counter: Mastery Items Achieved
    - `amount = 1`
- **If the following is true:**
  - **FromFromFrom:**
    - Fleet flag *"undine_dwellers_2"* is set
- **Then do:**
  - Set country flag *"undine_dwellers_2_defeated"*
  - **Add Event Chain Counter:**
    - Event Chain: Master Of The Fluidic Chain
    - Counter: Mastery Items Achieved
    - `amount = 1`
- **If the following is true:**
  - **FromFromFrom:**
    - Fleet flag *"undine_dwellers_3"* is set
- **Then do:**
  - Set country flag *"undine_dwellers_3_defeated"*
  - **Add Event Chain Counter:**
    - Event Chain: Master Of The Fluidic Chain
    - Counter: Mastery Items Achieved
    - `amount = 1`
- **If the following is true:**
  - Country flag *"undine_dwellers_1_defeated"* is set
  - Country flag *"undine_dwellers_2_defeated"* is set
  - Country flag *"undine_dwellers_3_defeated"* is set
- **Then do:**
  - Set country flag *"cleansing_the_fluidic_realm_resolved"*
  - Set country flag *"fluidic_dwellers_crushed"*
  - Trigger event [STH_undine_story.4](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) after 7 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_undine_story.1`](https://www.stnewhorizons.org/ai/events/STH_undine_story.1.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_story.1`](https://www.stnewhorizons.org/ai/events/STH_undine_story.1.md)
- depth 1: [Parasitic Lifeforms detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) (`STH_undine_story.2`)
- depth 2: [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`)
- depth 3: [New bio-sculpting method found](https://www.stnewhorizons.org/ai/events/STH_undine_story.10.md) (`STH_undine_story.10`)
- depth 3: [`STH_undine_story.3`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3.md) <- **this event**
- depth 4: [`STH_undine_story.3000`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3000.md)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `master_of_the_fluidic_chain`

- **Title:** none in the data
- **Counters:** `mastery_objects_gained` (goal 4)
- **Picture:** `sth_GFX_evt_undineThreat`
- **Source file:** `STH_undine_event_chains.txt`
- **Other events referring to it (10):** [Parasitic Lifeforms detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) (`STH_undine_story.2`), [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.24.md) (`STH_undine_story.24`), [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`), [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`), [No trace of the Andine found](https://www.stnewhorizons.org/ai/events/STH_undine_story.33.md) (`STH_undine_story.33`), [Ancient Relic Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.34.md) (`STH_undine_story.34`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`), [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`), [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)

## Flags set by this event

`cleansing_the_fluidic_realm_resolved`, `fluidic_dwellers_crushed`, `undine_dwellers_1_defeated`, `undine_dwellers_2_defeated`, `undine_dwellers_3_defeated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
