# Augmented Realities

- **Type:** Event
- **ID:** `STH_klingon_story.1010`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1010](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Augmented Realities (text key `STH_klingon_story.1010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingonAugmentProject` ([image](https://www.stnewhorizons.org/pictures/klingonAugmentProject.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

The \[augmentTestColony.GetName\] colony has been utterly destroyed, but not before a number of outbreaks of the Human Augment virus have been reported across the \[Root.GetName\]. The destruction of \[augmentTestColony.GetName\] now looks to have been for nothing...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "augmentTestColony":**
  - Destroy Colony: **yes**

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_klingon_story.1010.a`

### Effects

- ***Behind the scenes:***
  - Set global flag *"augmentVirus"*
  - Klingon Augments Active: **yes**
  - Trigger event [STH_klingon_story.1007](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) after 180 days (random delay up to 15 days)

### Triggers events

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) (`STH_klingon_story.1007`)

### Flags set

`augmentVirus`

## Triggers (1)

Events this event fires:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) (`STH_klingon_story.1007`) - from option 1

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`)
- depth 1: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1001.md) (`STH_klingon_story.1001`)
- depth 1: [`STH_klingon_story.1002`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1002.md)
- depth 2: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1003.md) (`STH_klingon_story.1003`)
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1005.md) (`STH_klingon_story.1005`)
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1006.md) (`STH_klingon_story.1006`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) (`STH_klingon_story.1007`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1008.md) (`STH_klingon_story.1008`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1011.md) (`STH_klingon_story.1011`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1012.md) (`STH_klingon_story.1012`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1013.md) (`STH_klingon_story.1013`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1010.md) (`STH_klingon_story.1010`) <- **this event**

## Flags set by this event

`augmentVirus`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
