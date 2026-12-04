# Augmented Realities

- **Type:** Event
- **ID:** `STH_federation_story.8`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.8](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Augmented Realities (text key `STH_federation_story.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:augment_research_target_2`
- **Picture:** `sth_GFX_evt_Augments2` ([image](https://www.stnewhorizons.org/pictures/augments2.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The research station orbiting \[augment_research_target_2.GetName\] has gone silent, in an apparent repeat on the attack on the station orbiting \[augment_research_target_1.GetName\].

\[Root.GetName\] strategists urge an immediate response, to prevent a repeat of the disaster at \[augment_research_target_1.GetName\].

**Condition** (this text is used if):

- **Target "augment research target 2":**
  - Has Research Station: **yes**

## Description variant 2 of 2

While the research station orbiting \[augment_research_target_2.GetName\] was scuttled, a number of items were left in stealthed storage units in the area. Proximity pings have triggered recently, and given the item's connection to the Eugenics War, \[Root.GetName\] strategists urge an immediate response.

**Condition** (this text is used if):

- **Target "augment research target 2":**
  - Has Research Station: **no**

## Options (1)

1. Send a military team to investigate.

## Option 1 of 1: Send a military team to investigate.

Button text key: `STH_federation_story.8.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - **Enable special project:**
    - Name: Cold Stations
    - Location: Event Target:Augment Research Target 2
    - Owner: Root
- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_federation_story.10](https://www.stnewhorizons.org/ai/events/STH_federation_story.10.md) after 30 days (random delay up to 5 days)
    - **30:**
      - Trigger event [STH_federation_story.9](https://www.stnewhorizons.org/ai/events/STH_federation_story.9.md) after 30 days (random delay up to 5 days)

## Triggered By (2)

Events that fire this event:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.3.md) (`STH_federation_story.3`) - via its own effects (not a specific option)
- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.7.md) (`STH_federation_story.7`) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.9.md) (`STH_federation_story.9`) - from the event's own effects (not a specific option)
- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.10.md) (`STH_federation_story.10`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`)
- depth 1: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.2.md) (`STH_federation_story.2`)
- depth 2: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.3.md) (`STH_federation_story.3`)
- depth 3: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.8.md) (`STH_federation_story.8`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
