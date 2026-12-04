# The colAndor Scrolls

- **Type:** Event
- **ID:** `STH_tellarite_story.14`
- **Listed in:** [Events > STH_tellarite_story](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.14](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tellarite_story` (faction: generic, category: story, 26 events)
- **Title:** The colAndor Scrolls (text key `STH_tellarite_story.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationTellar` ([image](https://www.stnewhorizons.org/pictures/federationTellar.webp))
- **Source file:** `STH_tellarite_story_events.txt`

## Description

The \[From.GetName\] has once again refused to return the colAndor scrolls to \[Root.Capital.GetName\] despite the best efforts of \[FromFrom.GetRulerTitle\] \[FromFrom.GetRulerName\] of the \[FromFrom.GetName\] to negotiate on our behalf. Many across the \[Root.GetName\] now feel that diplomacy has reached an end on the matter.

## Options (1)

1. This is intolerable!

## Option 1 of 1: This is intolerable!

Button text key: `STH_tellarite_story.14.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"andorian_empire"* is set
  - **Then do:**
    - Trigger event [STH_tellarite_story.15](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.15.md) after 360 days (random delay up to 90 days)

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.15.md) (`STH_tellarite_story.15`)

## Triggered By (1)

Events that fire this event:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.12.md) (`STH_tellarite_story.12`) - via option 1 "The answer is still no."

## Triggers (1)

Events this event fires:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.15.md) (`STH_tellarite_story.15`) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`)
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) (`STH_tellarite_story.2`)
- depth 2: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.25.md) (`STH_tellarite_story.25`)
- depth 3: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.12.md) (`STH_tellarite_story.12`)
- depth 4: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.14.md) (`STH_tellarite_story.14`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
