# Embassy Bombing

- **Type:** Event
- **ID:** `STH_vulcan_story.1001`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1001](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Embassy Bombing (text key `STH_vulcan_story.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_earthEmbassyBomb1` ([image](https://www.stnewhorizons.org/pictures/earthEmbassyBomb1.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

The \[Root.GetName\] embassy on \[From.Capital.GetName\] has been the target of a successful terrorist attack. Several hundred \[Root.GetSpeciesName\] and \[From.GetSpeciesName\] casualties have been reported.

Domestic violence is almost unheard of on \[From.Capital.GetName\] and no group has yet claimed responsibility. However, many in the \[From.GetSpeciesName\] intelligence service believe the bombing to be the work of the Syrrannite movement, a group dissatisfied with the \[From.GetRulerName\] administration's foreign policy.

## Options (2)

1. Approve investigation.
2. Allow \[From.GetName\] to handle matters.

## Option 1 of 2: Approve investigation.

Button text key: `STH_vulcan_story.1001.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_vulcan_story.1003](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1003.md) after 7 days

### Triggers events

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1003.md) (`STH_vulcan_story.1003`)

## Option 2 of 2: Allow \[From.GetName\] to handle matters.

Button text key: `STH_vulcan_story.1001.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_vulcan_story.1050](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) after 7 days

### Triggers events

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)

## Triggered By (1)

Events that fire this event:

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`) - via option 1 "Most illogical."

## Triggers (2)

Events this event fires:

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1003.md) (`STH_vulcan_story.1003`) - from option 1
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`) - from option 2

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
