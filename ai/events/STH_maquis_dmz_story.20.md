# Tension in the DMZ Continues

- **Type:** Event
- **ID:** `STH_maquis_dmz_story.20`
- **Listed in:** [Events > STH_maquis_dmz_story](https://www.stnewhorizons.org/ai/events/groups/sth-maquis-dmz-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.20](https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_maquis_dmz_story` (faction: generic, category: story, 17 events)
- **Title:** Tension in the DMZ Continues (text key `STH_maquis_dmz_story.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_maquis_dmz_story_events.txt`

## Description

\[From.GetRulerTitle\] \[From.GetRulerName\] of the \[From.GetName\] has made a public address condemning the violence on both sides of the divide in the \[FromFromFromFrom.GetName\].

## Trigger Conditions

The event can only fire if:

- The source (4th level) exists

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_maquis_story.20.a`

## Triggered By (1)

Events that fire this event:

- [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.3.md) (`STH_maquis_dmz_story.3`) - via option 1 "Condemn the violence."

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md)
- depth 1: [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.3.md) (`STH_maquis_dmz_story.3`)
- depth 2: [Tension in the DMZ Continues](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.20.md) (`STH_maquis_dmz_story.20`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
