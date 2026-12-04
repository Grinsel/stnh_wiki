# Ferengi Great Monetary Collapse

- **Type:** Event
- **ID:** `STH_ferengi_story.1003`
- **Listed in:** [Events > STH_ferengi_story](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.1003](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.1003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_story` (faction: ferengi, category: story, 15 events)
- **Title:** Ferengi Great Monetary Collapse (text key `STH_ferengi_story.1003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferenginar` ([image](https://www.stnewhorizons.org/pictures/ferenginar.webp))
- **Source file:** `STH_ferengi_story_events.txt`

## Description

\[From.GetRulerTitle\] \[From.GetRulerName\] of the \[From.GetName\] is under heavy pressure to resign following a mishandling of an economic crisis on \[From.Capital.GetName\].

Many on \[From.Capital.GetName\] describe how rampant inflation and currency devaluation burn like wildfires through the lush financial foliage of the \[From.GetName\].

## Options (3)

1. Unfortunate.
2. This doesn't concern us.
3. Serves them right.

## Option 1 of 3: Unfortunate.

Button text key: `STH_ferengi_story.1003.a`

## Option 2 of 3: This doesn't concern us.

Button text key: `STH_ferengi_story.1003.b`

## Option 3 of 3: Serves them right.

Button text key: `STH_ferengi_story.1003.c`

## Triggered By (1)

Events that fire this event:

- [Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1002.md) (`STH_ferengi_story.1002`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Market Troubles](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1000.md) (`STH_ferengi_story.1000`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Market Troubles](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1000.md) (`STH_ferengi_story.1000`)
- depth 1: [Market Troubles Resolved](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1001.md) (`STH_ferengi_story.1001`)
- depth 1: [Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1002.md) (`STH_ferengi_story.1002`)
- depth 2: [Ferengi Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1003.md) (`STH_ferengi_story.1003`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
