# Market Troubles Resolved

- **Type:** Event
- **ID:** `STH_ferengi_story.1001`
- **Listed in:** [Events > STH_ferengi_story](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.1001](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_story` (faction: ferengi, category: story, 15 events)
- **Title:** Market Troubles Resolved (text key `STH_ferengi_story.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferenginar` ([image](https://www.stnewhorizons.org/pictures/ferenginar.webp))
- **Source file:** `STH_ferengi_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s laissez-faire approach to the economic woe that looked set to befall \[Root.Capital.GetName\] has paid off. The markets calmed themselves, and in the process a number of cunning businessmen made their fortunes.

**Condition** (this text is used if):

- **None of these:**
  - Has active modifier **Economic Intervention**
  - Has active modifier **Major Economic Intervention**

## Description variant 2 of 3

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s light touch approach to the economic woe that looked set to befall \[Root.Capital.GetName\] has paid off. The markets calmed themselves following a series of small investments made in key sectors, and in the process a number of cunning businessmen made their fortunes.

**Condition** (this text is used if):

- Has active modifier **Economic Intervention**

## Description variant 3 of 3

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s hands on approach to the economic woe that looked set to befall \[Root.Capital.GetName\] has paid off. The markets calmed themselves following a series of major investments made in key sectors, and in the process a number of cunning businessmen made their fortunes.

**Condition** (this text is used if):

- Has active modifier **Major Economic Intervention**

## Options (1)

1. Excellent!

## Option 1 of 1: Excellent!

Button text key: `STH_ferengi_story.1001.a`

### Effects

- ***Behind the scenes:***
  - Remove modifier **"Economic Intervention"**
  - Remove modifier **"Major Economic Intervention"**
- Apply modifier **"Sound Economic Stewardship"** for 720 days

## Triggered By (1)

Events that fire this event:

- [Market Troubles](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1000.md) (`STH_ferengi_story.1000`) - via option 1 "Let the market decide winners and losers.", option 2 "Target some small investments.", option 3 "Prepare a large investment package."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Market Troubles](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1000.md) (`STH_ferengi_story.1000`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Market Troubles](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1000.md) (`STH_ferengi_story.1000`)
- depth 1: [Market Troubles Resolved](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1001.md) (`STH_ferengi_story.1001`) <- **this event**
- depth 1: [Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1002.md) (`STH_ferengi_story.1002`)
- depth 2: [Ferengi Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1003.md) (`STH_ferengi_story.1003`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
