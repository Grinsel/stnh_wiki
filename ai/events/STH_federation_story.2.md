# Augmented Realities

- **Type:** Event
- **ID:** `STH_federation_story.2`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Augmented Realities (text key `STH_federation_story.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:augment_research_target_1`
- **Picture:** `sth_GFX_evt_Augments2` ([image](https://www.stnewhorizons.org/pictures/augments2.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The research station orbiting \[augment_research_target_1.GetName\] has gone silent, missing several scheduled check-ins.

Unknown to the public, the station is one of two across \[Root.GetName\] space still carrying frozen embryos of genetically augmented Humans.

These remnants from the Eugenics Wars have been kept hidden for over a century, though now it appears that secrecy has been undone.

## Options (1)

1. Send a military team to investigate.

## Option 1 of 1: Send a military team to investigate.

Button text key: `STH_federation_story.2.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - **Enable special project:**
    - Name: Cold Stations
    - Location: Event Target:Augment Research Target 1
    - Owner: Root
- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_federation_story.4](https://www.stnewhorizons.org/ai/events/STH_federation_story.4.md) after 30 days (random delay up to 5 days)
    - **30:**
      - Trigger event [STH_federation_story.3](https://www.stnewhorizons.org/ai/events/STH_federation_story.3.md) after 30 days (random delay up to 5 days)

## Triggered By (1)

Events that fire this event:

- [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`) - via option 1 "Worrying."

## Triggers (2)

Events this event fires:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.3.md) (`STH_federation_story.3`) - from the event's own effects (not a specific option)
- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.4.md) (`STH_federation_story.4`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`)
- depth 1: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.2.md) (`STH_federation_story.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
