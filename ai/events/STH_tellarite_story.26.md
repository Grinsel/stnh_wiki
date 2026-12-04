# The colAndor Scrolls

- **Type:** Event
- **ID:** `STH_tellarite_story.26`
- **Listed in:** [Events > STH_tellarite_story](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.26](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tellarite_story` (faction: generic, category: story, 26 events)
- **Title:** The colAndor Scrolls (text key `STH_tellarite_story.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationTellar` ([image](https://www.stnewhorizons.org/pictures/federationTellar.webp))
- **Source file:** `STH_tellarite_story_events.txt`

## Description

The \[From.GetName\] has agreed to return the colAndor scrolls.

With continued access to the scrolls agreed for all \[From.GetName\] citizens, the \[From.GetSpeciesName\] government has agreed to an admission of wrongdoing which has gone a long way to placate many of those on \[Root.Capital.GetName\] who demanded the scroll's return.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Tooltip info:**
  - **Transfer Relic:**
    - Target Country: Root
    - Country: Root.From
    - Relic: colAndor Scrolls

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_tellarite_story.26.a`

### Effects

- Small Fixed Energy Reward: **yes**

## Triggered By (2)

Events that fire this event:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) (`STH_tellarite_story.2`) - via option 4 "Very well, the scrolls will return to \[From.Capital.GetName\]."
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.12.md) (`STH_tellarite_story.12`) - via option 3 "Very well, the scrolls will return to \[From.Capital.GetName\]."

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`)
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) (`STH_tellarite_story.2`)
- depth 2: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.26.md) (`STH_tellarite_story.26`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
