# Khhhaaaaaaaaan

- **Type:** Event
- **ID:** `STH_federation_story.920`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.920](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.920)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Khhhaaaaaaaaan (text key `STH_federation_story.920.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

With the destruction of our fleet, nothing can now stop Khan from deploying Genesis and taking over the system.

## Options (1)

1. They must be stopped.

## Option 1 of 1: They must be stopped.

Button text key: `STH_federation_story.920.a`

### Effects

- Tiny Fixed Influence Cost: **yes**
- Trigger event [STH_federation_story.921](https://www.stnewhorizons.org/ai/events/STH_federation_story.921.md) after 2 days

### Triggers events

- [The Needs Of The Many](https://www.stnewhorizons.org/ai/events/STH_federation_story.921.md) (`STH_federation_story.921`)

## Triggered By (1)

Events that fire this event:

- [A No-Win Scenario](https://www.stnewhorizons.org/ai/events/STH_federation_story.919.md) (`STH_federation_story.919`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The Needs Of The Many](https://www.stnewhorizons.org/ai/events/STH_federation_story.921.md) (`STH_federation_story.921`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [A No-Win Scenario](https://www.stnewhorizons.org/ai/events/STH_federation_story.919.md) (`STH_federation_story.919`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A No-Win Scenario](https://www.stnewhorizons.org/ai/events/STH_federation_story.919.md) (`STH_federation_story.919`)
- depth 1: [Khhhaaaaaaaaan](https://www.stnewhorizons.org/ai/events/STH_federation_story.920.md) (`STH_federation_story.920`) <- **this event**
- depth 2: [The Needs Of The Many](https://www.stnewhorizons.org/ai/events/STH_federation_story.921.md) (`STH_federation_story.921`)
- depth 3: [Human Augments](https://www.stnewhorizons.org/ai/events/STH_federation_story.922.md) (`STH_federation_story.922`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
