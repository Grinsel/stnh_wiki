# Empty Orbit at Cheron

- **Type:** Event
- **ID:** `STH_war_story.114`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.114](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.114)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Empty Orbit at Cheron (text key `STH_war_story.114.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Our task force has reached \[planet_cheron.GetName\], but the expected Romulan concentration is not there. The system bears all the signs of deliberate preparation meant to be found and just enough activity to draw our attention, but no decisive fleet action materialises.

Cheron was a screen. The Romulans wanted Starfleet watching the wrong frontier.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- Country flag *"cheron_feint_confirmed"* is set

## Options (1)

1. Cheron was never the real blow.

## Option 1 of 1: Cheron was never the real blow.

Button text key: `STH_war_story.114.a`

## Triggered By (1)

Events that fire this event:

- [Battle of \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.54.md) (`STH_war_story.54`) - via option 1 "Understood."

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [`STH_war_story.118`](https://www.stnewhorizons.org/ai/events/STH_war_story.118.md)
- depth 4: [`STH_war_story.125`](https://www.stnewhorizons.org/ai/events/STH_war_story.125.md)
- depth 5: [`STH_war_story.136`](https://www.stnewhorizons.org/ai/events/STH_war_story.136.md)
- depth 6: [Battle of \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.54.md) (`STH_war_story.54`)
- depth 7: [Empty Orbit at Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.114.md) (`STH_war_story.114`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
