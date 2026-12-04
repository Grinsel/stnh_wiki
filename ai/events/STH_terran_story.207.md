# Experiment Complete

- **Type:** Event
- **ID:** `STH_terran_story.207`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.207](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.207)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** Experiment Complete (text key `STH_terran_story.207.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

The scientist in charge of the experiement into Red Matter has informed us that the experiment has concluded with no further anomalies or strange results. The strange readings from the sun appear to have ceased and our supply of Red Matter has been exhausted.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"terran_vengeance_success_1"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Add Stored Research:**
  - Type: Engineering
  - `amount = 550`

## Triggered By (2)

Events that fire this event:

- [Major scientific breakthrough](https://www.stnewhorizons.org/ai/events/STH_terran_story.202.md) (`STH_terran_story.202`) - via option 1 "Keep up the experiment."
- [Disappointing results](https://www.stnewhorizons.org/ai/events/STH_terran_story.203.md) (`STH_terran_story.203`) - via option 1 "What a waste of time."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Major scientific breakthrough](https://www.stnewhorizons.org/ai/events/STH_terran_story.202.md) (`STH_terran_story.202`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Major scientific breakthrough](https://www.stnewhorizons.org/ai/events/STH_terran_story.202.md) (`STH_terran_story.202`)
- depth 1: [Incoming Transmission from experiment site](https://www.stnewhorizons.org/ai/events/STH_terran_story.205.md) (`STH_terran_story.205`)
- depth 1: [Experiment Complete](https://www.stnewhorizons.org/ai/events/STH_terran_story.207.md) (`STH_terran_story.207`) <- **this event**
- depth 2: [Terran Empire under attack!](https://www.stnewhorizons.org/ai/events/STH_terran_story.206.md) (`STH_terran_story.206`)
- depth 2: [Khan Noonien Singh Takes over the Empire](https://www.stnewhorizons.org/ai/events/STH_terran_story.210.md) (`STH_terran_story.210`)
- depth 2: [Disappointing results](https://www.stnewhorizons.org/ai/events/STH_terran_story.203.md) (`STH_terran_story.203`)

## Flags set by this event

`terran_vengeance_success_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
