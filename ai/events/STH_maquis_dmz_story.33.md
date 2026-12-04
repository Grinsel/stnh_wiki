# The \[FromFrom.GetName\]

- **Type:** Event
- **ID:** `STH_maquis_dmz_story.33`
- **Listed in:** [Events > STH_maquis_dmz_story](https://www.stnewhorizons.org/ai/events/groups/sth-maquis-dmz-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.33](https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.33)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_maquis_dmz_story` (faction: generic, category: story, 17 events)
- **Title:** The \[FromFrom.GetName\] (text key `STH_maquis_story.33.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_maquisValJean` ([image](https://www.stnewhorizons.org/pictures/maquisValJean.webp))
- **Source file:** `STH_maquis_dmz_story_events.txt`

## Description

The \[From.GetName\] has declared war against the \[FromFrom.GetName\], referring to what it claims are the \[FromFrom.GetName\]'s numerous crimes against the \[From.GetSpeciesName\] people.

Without outside support it is unlikely the \[FromFrom.GetName\] will survive.

## Options (2)

1. The \[Root.GetName\] must intervene.
2. The \[FromFrom.GetName\] made its choice.

## Option 1 of 2: The \[Root.GetName\] must intervene.

Button text key: `STH_maquis_story.33.a`

### Effects

- Join War: Fromfrom

## Option 2 of 2: The \[FromFrom.GetName\] made its choice.

Button text key: `STH_maquis_story.33.b`

## Triggered By (1)

Events that fire this event:

- [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.31.md) (`STH_maquis_dmz_story.31`) - via option 3 "Crush the \[FromFrom.GetName\]."

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md)
- depth 1: [`STH_maquis_dmz_story.4`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.4.md)
- depth 2: [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.31.md) (`STH_maquis_dmz_story.31`)
- depth 3: [The \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.33.md) (`STH_maquis_dmz_story.33`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
