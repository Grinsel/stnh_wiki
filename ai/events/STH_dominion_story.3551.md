# STH_dominion_story.3551

- **Type:** Event
- **ID:** `STH_dominion_story.3551`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.3551](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.3551)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"sth_dom_war_cleanup_355_pending"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"sth_dom_war_cleanup_355_pending"*
- Rebellion Remove From Wars: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Set Subject Of:**
    - Who: None
  - Trigger event [STH_dominion_story.356](https://www.stnewhorizons.org/ai/events/STH_dominion_story.356.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_story.357](https://www.stnewhorizons.org/ai/events/STH_dominion_story.357.md)
- *Log: "STH_dominion_story.3551 - deferred surrender cleanup complete"*

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_story.355`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.355.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [A free Cardassia](https://www.stnewhorizons.org/ai/events/STH_dominion_story.356.md) (`STH_dominion_story.356`) - from the event's own effects (not a specific option)
- [Abandon Cardassia](https://www.stnewhorizons.org/ai/events/STH_dominion_story.357.md) (`STH_dominion_story.357`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_klingon_houses.3051`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md)
- depth 5: [`STH_war.9961`](https://www.stnewhorizons.org/ai/events/STH_war.9961.md)
- depth 6: [`STH_dominion_story.355`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.355.md)
- depth 7: [`STH_dominion_story.3551`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.3551.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
