# STH_dominion_story.318

- **Type:** Event
- **ID:** `STH_dominion_story.318`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.318](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.318)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_dominion_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **The root scope:**
  - Country flag *"the_dominion"* is set
- **For any country where:**
  - Country flag *"alpha_quadrant_dom_war"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_dominion_story.320](https://www.stnewhorizons.org/ai/events/STH_dominion_story.320.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_quadrant_dom_war"* is set
  - Remember this as target *"dom_war_loser"*
  - Remove country flag *"alpha_quadrant_dom_war"*
  - Trigger event [STH_dominion_story.321](https://www.stnewhorizons.org/ai/events/STH_dominion_story.321.md) after 2 days
- Trigger event [STH_dominion_story.3181](https://www.stnewhorizons.org/ai/events/STH_dominion_story.3181.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Dominion War Won](https://www.stnewhorizons.org/ai/events/STH_dominion_story.320.md) (`STH_dominion_story.320`) - from the event's own effects (not a specific option)
- [Dominion War Lost](https://www.stnewhorizons.org/ai/events/STH_dominion_story.321.md) (`STH_dominion_story.321`) - from the event's own effects (not a specific option)
- [`STH_dominion_story.3181`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.3181.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_dominion_story.318`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.318.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
