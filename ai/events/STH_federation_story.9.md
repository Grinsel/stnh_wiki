# Augmented Realities

- **Type:** Event
- **ID:** `STH_federation_story.9`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.9](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Augmented Realities (text key `STH_federation_story.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:augment_research_target_2`
- **Picture:** `sth_GFX_evt_Augments2` ([image](https://www.stnewhorizons.org/pictures/augments2.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The research station orbiting \[augment_research_target_2.GetName\] has been destroyed, and with it any leads on who is responsible.

Prior to it's destruction, local monitoring systems identified a small fleet preparing to enter warp on an unknown vector.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"augment_research_target_2"* is set
  - **The fleet:**
    - Delete Fleet: This

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_federation_story.9.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.14](https://www.stnewhorizons.org/ai/events/STH_federation_story.14.md) after 360 days (random delay up to 30 days)

## Triggered By (1)

Events that fire this event:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.8.md) (`STH_federation_story.8`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.14.md) (`STH_federation_story.14`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`)
- depth 1: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.2.md) (`STH_federation_story.2`)
- depth 2: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.3.md) (`STH_federation_story.3`)
- depth 3: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.8.md) (`STH_federation_story.8`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.9.md) (`STH_federation_story.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
