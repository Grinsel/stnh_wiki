# STH_undine_story.3000

- **Type:** Event
- **ID:** `STH_undine_story.3000`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.3000](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.3000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_undine_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set
- **Not:** Country flag *"undine_defeated_dwellers"* is set
- Years passed: more than 20

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"undine_vanguard"* is set
    - Is player-controlled
  - Trigger event [STH_undine_story.10](https://www.stnewhorizons.org/ai/events/STH_undine_story.10.md) after 7 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [New bio-sculpting method found](https://www.stnewhorizons.org/ai/events/STH_undine_story.10.md) (`STH_undine_story.10`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_undine_story.1`](https://www.stnewhorizons.org/ai/events/STH_undine_story.1.md); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_story.1`](https://www.stnewhorizons.org/ai/events/STH_undine_story.1.md)
- depth 1: [Parasitic Lifeforms detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) (`STH_undine_story.2`)
- depth 2: [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`)
- depth 3: [New bio-sculpting method found](https://www.stnewhorizons.org/ai/events/STH_undine_story.10.md) (`STH_undine_story.10`)
- depth 3: [`STH_undine_story.3`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3.md)
- depth 4: [`STH_undine_story.3000`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3000.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
