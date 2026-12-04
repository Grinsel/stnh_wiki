# STH_dominion_story.355

- **Type:** Event
- **ID:** `STH_dominion_story.355`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.355](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.355)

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

- Global flag *"dominion_cardassian_scripted_freedom"* is set
- Country flag *"the_dominion"* is set
- **Not:** Country flag *"sth_dom_war_cleanup_355_pending"* is set
- **For any country where:**
  - Country flag *"quadrant_invasion_target_ufp"* is set OR Country flag *"quadrant_invasion_target_kdf"* is set OR Country flag *"quadrant_invasion_target"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_dom_war_cleanup_355_pending"*
- Trigger event [STH_dominion_story.3551](https://www.stnewhorizons.org/ai/events/STH_dominion_story.3551.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [`STH_war.9961`](https://www.stnewhorizons.org/ai/events/STH_war.9961.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_dominion_story.3551`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.3551.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_klingon_houses.3051`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md)
- depth 5: [`STH_war.9961`](https://www.stnewhorizons.org/ai/events/STH_war.9961.md)
- depth 6: [`STH_dominion_story.355`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.355.md) <- **this event**

## Flags set by this event

`sth_dom_war_cleanup_355_pending`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
