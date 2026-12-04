# Battle Report

- **Type:** Event
- **ID:** `STH_war_story.8`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.8](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Battle Report (text key `STH_war_story.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_earth_war1` ([image](https://www.stnewhorizons.org/pictures/romulan_earth_war_1.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Our field units have reported back another successful attack by our holo-drone, successfully sowing the seeds of doubt amongst our foes.

We should proceed with the next stage of our test and launch an attack against one of their worlds.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Attack Defeated](https://www.stnewhorizons.org/ai/events/STH_war_story.7.md) (`STH_war_story.7`) - via option 1 "We have an inbound communication."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Attack Defeated](https://www.stnewhorizons.org/ai/events/STH_war_story.7.md) (`STH_war_story.7`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Attack Defeated](https://www.stnewhorizons.org/ai/events/STH_war_story.7.md) (`STH_war_story.7`)
- depth 1: [Battle Report](https://www.stnewhorizons.org/ai/events/STH_war_story.8.md) (`STH_war_story.8`) <- **this event**
- depth 1: [Ally under attack](https://www.stnewhorizons.org/ai/events/STH_war_story.9.md) (`STH_war_story.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
