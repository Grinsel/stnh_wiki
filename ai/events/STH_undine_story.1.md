# STH_undine_story.1

- **Type:** Event
- **ID:** `STH_undine_story.1`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.1)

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

- Country flag *"undine_vanguard"* is set
- Is player-controlled
- Are Story Events Allowed: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"undine_human_start"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"undine_vanguard"* is set
  - Trigger event [STH_undine_story.2](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) after 600 days (random delay up to 100 days)
  - Set country flag *"undine_story_start"*
  - *Log: "STH_undine_story.2 - start queued"*
  - **Every Owned Ship:**
    - **Where:**
      - **None of these:**
        - Ship size is **Bio-Battleship**
        - Ship size is **Bio-Scout**
        - Ship size is **Bio-Frigate**
        - Ship size is **Bio-Cruiser**
        - Ship size is **Bio-Destroyer**
        - Ship size is **Bio-Ship**
        - Ship size is **Bio-Raider**
        - Ship class is **Starbase**
        - Ship class is **Science Ship**
        - Ship class is **Construction Ship**
    - Delete Ship: THIS
- **Pick a random country:**
  - **Where:**
    - Country flag *"andine_illuminatus"* is set
  - **Every Owned Ship:**
    - **Where:**
      - **None of these:**
        - Ship size is **Bio-Battleship**
        - Ship size is **Bio-Scout**
        - Ship size is **Bio-Frigate**
        - Ship size is **Bio-Cruiser**
        - Ship size is **Bio-Destroyer**
        - Ship size is **Bio-Ship**
        - Ship size is **Bio-Raider**
    - Delete Ship: THIS

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

## Triggers (1)

Events this event fires:

- [Parasitic Lifeforms detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) (`STH_undine_story.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_undine_story.1`](https://www.stnewhorizons.org/ai/events/STH_undine_story.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_story.1`](https://www.stnewhorizons.org/ai/events/STH_undine_story.1.md) <- **this event**
- depth 1: [Parasitic Lifeforms detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) (`STH_undine_story.2`)
- depth 2: [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`)
- depth 3: [New bio-sculpting method found](https://www.stnewhorizons.org/ai/events/STH_undine_story.10.md) (`STH_undine_story.10`)
- depth 3: [`STH_undine_story.3`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3.md)
- depth 4: [`STH_undine_story.3000`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3000.md)

## Flags set by this event

`undine_human_start`, `undine_story_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
