# USS Vengeance ready to return to service

- **Type:** Event
- **ID:** `STH_terran_story.209`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.209](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.209)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** USS Vengeance ready to return to service (text key `STH_terran_story.209.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_vengeance` ([image](https://www.stnewhorizons.org/pictures/vengeance.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

Our Imperial Engineers have fully restored the USS Vengeance to full service and it is ready to serve our glorious Empire and crush our enemies should they dare to take on the might of the Terran Empire!

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Create Vengeance Fleet 2: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Vengeance destroyed](https://www.stnewhorizons.org/ai/events/STH_terran_story.208.md) (`STH_terran_story.208`) - via option 1 "Capture and Repair the USS Vengeance."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Vengeance destroyed](https://www.stnewhorizons.org/ai/events/STH_terran_story.208.md) (`STH_terran_story.208`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vengeance destroyed](https://www.stnewhorizons.org/ai/events/STH_terran_story.208.md) (`STH_terran_story.208`)
- depth 1: [USS Vengeance ready to return to service](https://www.stnewhorizons.org/ai/events/STH_terran_story.209.md) (`STH_terran_story.209`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
