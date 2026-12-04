# Embassy Bombing

- **Type:** Event
- **ID:** `STH_vulcan_story.1006`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1006](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Embassy Bombing (text key `STH_vulcan_story.1006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

The \[From.GetSpeciesName\] investigators sent to \[Root.Capital.GetName\] to investigate the bombing of the \[From.GetName\] embassy have concluded their operation.

No conclusive evidence was discovered, though circumstantial evidence reaffirms our initial view that this was an attrocity carried out by Syrrannite dissidents.

## Options (2)

1. Publicly blame Syrrannite movement.
2. Continue to investigate.

## Option 1 of 2: Publicly blame Syrrannite movement.

Button text key: `STH_vulcan_story.1006.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_vulcan_story.1051](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) after 3 days
  - Trigger event [STH_vulcan_story.1052](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) after 90 days (random delay up to 3 days)

### Triggers events

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) (`STH_vulcan_story.1051`)
- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`)

## Option 2 of 2: Continue to investigate.

Button text key: `STH_vulcan_story.1006.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_vulcan_story.1061](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1061.md) after 3 days
  - Trigger event [STH_vulcan_story.1060](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1060.md) after 28 days (random delay up to 3 days)

### Triggers events

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1060.md) (`STH_vulcan_story.1060`)
- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1061.md) (`STH_vulcan_story.1061`)

## Triggered By (1)

Events that fire this event:

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1005.md) (`STH_vulcan_story.1005`) - via option 2 "Hand over to the Vulcan Authorities."

## Triggers (4)

Events this event fires:

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) (`STH_vulcan_story.1051`) - from option 1
- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`) - from option 1
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1060.md) (`STH_vulcan_story.1060`) - from option 2
- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1061.md) (`STH_vulcan_story.1061`) - from option 2

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) (`STH_vulcan_story.1051`)
- depth 4: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1006.md) (`STH_vulcan_story.1006`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
