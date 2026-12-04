# Dominion War Won

- **Type:** Event
- **ID:** `STH_dominion_story.320`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.320](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.320)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Dominion War Won (text key `STH_dominion_story.320.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominionWar3` ([image](https://www.stnewhorizons.org/pictures/dominionWar3.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Victory is ours! Our victory in the Dominion War will go down in history as a momentous victory for \[Root.GetName\] and we have brought peace and triumph to our section of space. Now is the time to mourn the losses and to ensure that this can never happen again.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"the_dominion"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Remove global flag *"bajoran_wormhole_mined"*

## Triggered By (2)

Events that fire this event:

- [`STH_dominion_story.318`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.318.md) - via its own effects (not a specific option)
- [`STH_dominion_story.319`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.319.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_dominion_story.318`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.318.md)
- depth 5: [Dominion War Won](https://www.stnewhorizons.org/ai/events/STH_dominion_story.320.md) (`STH_dominion_story.320`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
