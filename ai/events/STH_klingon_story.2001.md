# Khitomer System under attack

- **Type:** Event
- **ID:** `STH_klingon_story.2001`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2001](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Khitomer System under attack (text key `STH_klingon_story.2001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_khitomer1` ([image](https://www.stnewhorizons.org/pictures/KhitomerPlanet.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Our scans have picked up a series of distress calls from the Klingon world of Khitomer, they are under attack from an unknown assailant and their defensive systems have been bypassed leaving the colony open to a devastating attack. We could dispatch a fleet of ships to investigate or leave the Klingons to deal with this internally.

## Options (2)

1. Prepare to send the klingons aid.
2. Leave the Klingons to deal with the situation.

## Option 1 of 2: Prepare to send the klingons aid.

Button text key: `STH_klingon_story.2001.a`

### Effects

- ***Behind the scenes:***
  - **Target "klingon empire":**
    - Trigger event [STH_klingon_story.2003](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2003.md) after 7 days

### Triggers events

- [Devastating Attack in Khitomer System](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2003.md) (`STH_klingon_story.2003`)

## Option 2 of 2: Leave the Klingons to deal with the situation.

Button text key: `STH_klingon_story.2001.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_klingon_story.2003](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2003.md) after 7 days

### Triggers events

- [Devastating Attack in Khitomer System](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2003.md) (`STH_klingon_story.2003`)

## Triggered By (1)

Events that fire this event:

- [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2000.md) (`STH_klingon_story.2000`) - via option 1 "Request help from the UFP.", option 2 "Request help from the Son'a.", option 3 "Request help from the Gorn.", option 4 "Request help from the Suliban."

## Triggers (1)

Events this event fires:

- [Devastating Attack in Khitomer System](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2003.md) (`STH_klingon_story.2003`) - from option 1, option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2000.md) (`STH_klingon_story.2000`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2000.md) (`STH_klingon_story.2000`)
- depth 1: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2001.md) (`STH_klingon_story.2001`) <- **this event**
- depth 1: [Khitomer System under attack](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2002.md) (`STH_klingon_story.2002`)
- depth 2: [Devastating Attack in Khitomer System](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2003.md) (`STH_klingon_story.2003`)
- depth 3: [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2004.md) (`STH_klingon_story.2004`)
- depth 3: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2007.md) (`STH_klingon_story.2007`)
- depth 4: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2005.md) (`STH_klingon_story.2005`)
- depth 5: [Khitomer: Arrived too late](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2006.md) (`STH_klingon_story.2006`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
