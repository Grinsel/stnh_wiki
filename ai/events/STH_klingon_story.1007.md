# Augmented Realities

- **Type:** Event
- **ID:** `STH_klingon_story.1007`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1007](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1007)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Augmented Realities (text key `STH_klingon_story.1007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

The Human Augment virus that started on \[augmentTestColony.GetName\] has spread across the entirety of the \[Root.GetName\]. Warriors and civilians alike are enraged at the mutations that have left them deformed imitations of the Human aliens.

Talk across \[Root.GetSpeciesName\] space is of rebellion against \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s rule.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_klingon_story.1007.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_klingon_story.1011](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1011.md) after 18 days (random delay up to 15 days)
    - **10:**
      - Trigger event [STH_klingon_story.1012](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1012.md) after 18 days (random delay up to 15 days)
  - Trigger event [STH_klingon_story.1013](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1013.md) after 18000 days (random delay up to 6000 days)
- Apply modifier **"Augment Virus"** for -1 days

### Triggers events

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1011.md) (`STH_klingon_story.1011`)
- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1012.md) (`STH_klingon_story.1012`)
- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1013.md) (`STH_klingon_story.1013`)

## Triggered By (3)

Events that fire this event:

- [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1005.md) (`STH_klingon_story.1005`) - via option 1 "Apply superior intelligence DNA.", option 2 "Apply superior reflexes and strength DNA."
- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1008.md) (`STH_klingon_story.1008`) - via option 1 "This is a disaster!"
- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1010.md) (`STH_klingon_story.1010`) - via option 1 "This is a disaster!"

## Triggers (3)

Events this event fires:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1011.md) (`STH_klingon_story.1011`) - from option 1
- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1012.md) (`STH_klingon_story.1012`) - from option 1
- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1013.md) (`STH_klingon_story.1013`) - from option 1

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`)
- depth 1: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1001.md) (`STH_klingon_story.1001`)
- depth 1: [`STH_klingon_story.1002`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1002.md)
- depth 2: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1003.md) (`STH_klingon_story.1003`)
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1005.md) (`STH_klingon_story.1005`)
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1006.md) (`STH_klingon_story.1006`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) (`STH_klingon_story.1007`) <- **this event**
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1008.md) (`STH_klingon_story.1008`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1011.md) (`STH_klingon_story.1011`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1012.md) (`STH_klingon_story.1012`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1013.md) (`STH_klingon_story.1013`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1010.md) (`STH_klingon_story.1010`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
