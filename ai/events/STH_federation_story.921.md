# The Needs Of The Many

- **Type:** Event
- **ID:** `STH_federation_story.921`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.921](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.921)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Needs Of The Many (text key `STH_federation_story.921.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genesis_planet` ([image](https://www.stnewhorizons.org/pictures/genesis_planet.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

With no one to stop them, Khan unleashed the Genesis device on the nearest planet, transforming it from lifeless rock to thriving world in a short space of time. Khan's Empire has a footing within our territory and these super humans carry the technology to rapidily create more Augmented humans and with Genesis in their hands they can expand and grow quickly.

Their hatred for their 'inferior' relatives make them a dangerous threat to humanity.

## Options (1)

1. Genesis unleashed.

## Option 1 of 1: Genesis unleashed.

Button text key: `STH_federation_story.921.a`

### Effects

- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - **Not:** Is the same as The root scope
  - Trigger event [STH_federation_story.922](https://www.stnewhorizons.org/ai/events/STH_federation_story.922.md)

### Triggers events

- [Human Augments](https://www.stnewhorizons.org/ai/events/STH_federation_story.922.md) (`STH_federation_story.922`)

## Triggered By (1)

Events that fire this event:

- [Khhhaaaaaaaaan](https://www.stnewhorizons.org/ai/events/STH_federation_story.920.md) (`STH_federation_story.920`) - via option 1 "They must be stopped."

## Triggers (1)

Events this event fires:

- [Human Augments](https://www.stnewhorizons.org/ai/events/STH_federation_story.922.md) (`STH_federation_story.922`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [A No-Win Scenario](https://www.stnewhorizons.org/ai/events/STH_federation_story.919.md) (`STH_federation_story.919`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A No-Win Scenario](https://www.stnewhorizons.org/ai/events/STH_federation_story.919.md) (`STH_federation_story.919`)
- depth 1: [Khhhaaaaaaaaan](https://www.stnewhorizons.org/ai/events/STH_federation_story.920.md) (`STH_federation_story.920`)
- depth 2: [The Needs Of The Many](https://www.stnewhorizons.org/ai/events/STH_federation_story.921.md) (`STH_federation_story.921`) <- **this event**
- depth 3: [Human Augments](https://www.stnewhorizons.org/ai/events/STH_federation_story.922.md) (`STH_federation_story.922`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
