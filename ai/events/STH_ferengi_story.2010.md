# Global Tongo Championship

- **Type:** Event
- **ID:** `STH_ferengi_story.2010`
- **Listed in:** [Events > STH_ferengi_story](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.2010](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.2010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_story` (faction: ferengi, category: story, 15 events)
- **Title:** Global Tongo Championship (text key `STH_ferengi_story.2010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiTongo` ([image](https://www.stnewhorizons.org/pictures/ferengiTongo.webp))
- **Source file:** `STH_ferengi_story_events.txt`

## Description

Trusting in the anonymous messenger's strategies has paid off as \[Root.GetRulerTitle\] \[Root.GetRulerName\] has won the Global Tongo Championship, taking the top prize.

Intrigued by the brilliance of how subtly each piece of advice was targeted at each opponent, \[Root.GetRulerName\] ponders whether to attempt to strike up a correspondence outside of the Tongo hall.

## Options (2)

1. Begin correspondence.
2. Back to business.

## Option 1 of 2: Begin correspondence.

Button text key: `STH_ferengi_story.2010.a`

### Effects

- **The leader:**
  - +1 Add Skill
- Medium Fixed Energy Reward: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_ferengi_story.2012](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2012.md) after 28 days

### Triggers events

- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2012.md) (`STH_ferengi_story.2012`)

## Option 2 of 2: Back to business.

Button text key: `STH_ferengi_story.2010.b`

### Effects

- **The leader:**
  - +1 Add Skill
- Medium Fixed Energy Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2001.md) (`STH_ferengi_story.2001`) - via option 1 "Accept the advice."

## Triggers (1)

Events this event fires:

- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2012.md) (`STH_ferengi_story.2012`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2000.md) (`STH_ferengi_story.2000`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2000.md) (`STH_ferengi_story.2000`)
- depth 1: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2001.md) (`STH_ferengi_story.2001`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2005.md) (`STH_ferengi_story.2005`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2006.md) (`STH_ferengi_story.2006`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2010.md) (`STH_ferengi_story.2010`) <- **this event**
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2011.md) (`STH_ferengi_story.2011`)
- depth 3: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2012.md) (`STH_ferengi_story.2012`)
- depth 4: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2013.md) (`STH_ferengi_story.2013`)
- depth 5: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2014.md) (`STH_ferengi_story.2014`)
- depth 6: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2015.md) (`STH_ferengi_story.2015`)
- depth 7: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2016.md) (`STH_ferengi_story.2016`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
