# The \[FromFrom.GetName\]

- **Type:** Event
- **ID:** `STH_maquis_story.30`
- **Listed in:** [Events > STH_maquis_story](https://www.stnewhorizons.org/ai/events/groups/sth-maquis-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_maquis_story&selectedEvent=STH_maquis_story.30](https://www.stnewhorizons.org/events.html?namespace=STH_maquis_story&selectedEvent=STH_maquis_story.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_maquis_story` (faction: generic, category: story, 15 events)
- **Title:** The \[FromFrom.GetName\] (text key `STH_maquis_story.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_maquis_story_events.txt`

## Description

Almost unthinkable our citizens in the \[FromFromFrom.GetName\] have declared their independence and established a new state, the \[FromFrom.GetName\].

Dissatisfied with years of attacks by agents of the \[From.GetName\], they have vowed to defend their homes no matter the cost.

## Options (2)

1. Understood.
2. Become the \[FromFrom.GetName\].

## Option 1 of 2: Understood.

Button text key: `STH_maquis_story.30.a`

## Option 2 of 2: Become the \[FromFrom.GetName\].

Button text key: `STH_maquis_story.30.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_maquis_story.34](https://www.stnewhorizons.org/ai/events/STH_maquis_story.34.md)

### Triggers events

- [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.34.md) (`STH_maquis_story.34`)

## Triggered By (1)

Events that fire this event:

- [`STH_maquis_story.4`](https://www.stnewhorizons.org/ai/events/STH_maquis_story.4.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.34.md) (`STH_maquis_story.34`) - from option 2

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_maquis_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_story.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_maquis_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_story.1.md)
- depth 1: [`STH_maquis_story.4`](https://www.stnewhorizons.org/ai/events/STH_maquis_story.4.md)
- depth 2: [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_story.30.md) (`STH_maquis_story.30`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
