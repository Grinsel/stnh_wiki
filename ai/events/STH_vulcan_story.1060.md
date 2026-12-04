# Embassy Bombing

- **Type:** Event
- **ID:** `STH_vulcan_story.1060`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1060](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1060)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Embassy Bombing (text key `STH_vulcan_story.1060.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

The investigation team's suspicions continue to be raised by evidence regarded as too strongly in favour of blaming the Syrrannite movement for the embassy bombing.

The lead investigator herself suggests that only a fullscale mission into the dangerous Vulcan's Forge region may be able to decisively conclude matters.

## Options (2)

1. Publicly blame Syrrannite movement.
2. Continue to investigate.

## Option 1 of 2: Publicly blame Syrrannite movement.

Button text key: `STH_vulcan_story.1060.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_vulcan_story.1062](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1062.md) after 4 days
  - Trigger event [STH_vulcan_story.1052](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) after 3 days

### Triggers events

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`)
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1062.md) (`STH_vulcan_story.1062`)

## Option 2 of 2: Continue to investigate.

Button text key: `STH_vulcan_story.1060.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1063](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1063.md) after 28 days

### Triggers events

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1063.md) (`STH_vulcan_story.1063`)

## Triggered By (4)

Events that fire this event:

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1006.md) (`STH_vulcan_story.1006`) - via option 2 "Continue to investigate."
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1035.md) (`STH_vulcan_story.1035`) - via option 2 "Continue to investigate."
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1038.md) (`STH_vulcan_story.1038`) - via option 2 "Continue to investigate."
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`) - via option 2 "Continue to investigate."

## Triggers (3)

Events this event fires:

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`) - from option 1
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1062.md) (`STH_vulcan_story.1062`) - from option 1
- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1063.md) (`STH_vulcan_story.1063`) - from option 2

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1060.md) (`STH_vulcan_story.1060`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
