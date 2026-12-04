# Global Tongo Championship

- **Type:** Event
- **ID:** `STH_ferengi_story.2001`
- **Listed in:** [Events > STH_ferengi_story](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.2001](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_story` (faction: ferengi, category: story, 15 events)
- **Title:** Global Tongo Championship (text key `STH_ferengi_story.2001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiTongo` ([image](https://www.stnewhorizons.org/pictures/ferengiTongo.webp))
- **Source file:** `STH_ferengi_story_events.txt`

## Description

Progressing through the early rounds has proven tougher than \[Root.GetRulerTitle\] \[Root.GetRulerName\] anticipated, with victory accomplished by the thinnest of profit margins.

During the third day's break an anonymous message was sent direct to \[Root.GetRulerName\]'s personal inbox, containing a number of brilliant strategies for beating the next round's opponents.

While it would prove embarrassing if it came to public attention that the \[Root.GetRulerTitle\] required assistance to win, it might be worth the risk to avoid outright defeat.

## Options (2)

1. Accept the advice.
2. Ignore the advice.

## Option 1 of 2: Accept the advice.

Button text key: `STH_ferengi_story.2001.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_ferengi_story.2010](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2010.md) after 7 days
    - **10:**
      - Trigger event [STH_ferengi_story.2011](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2011.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2010.md) (`STH_ferengi_story.2010`)
- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2011.md) (`STH_ferengi_story.2011`)

## Option 2 of 2: Ignore the advice.

Button text key: `STH_ferengi_story.2001.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_ferengi_story.2005](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2005.md) after 7 days
    - **60:**
      - Trigger event [STH_ferengi_story.2006](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2006.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2005.md) (`STH_ferengi_story.2005`)
- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2006.md) (`STH_ferengi_story.2006`)

## Triggered By (1)

Events that fire this event:

- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2000.md) (`STH_ferengi_story.2000`) - via option 1 "Enter the championship."

## Triggers (4)

Events this event fires:

- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2005.md) (`STH_ferengi_story.2005`) - from option 2
- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2006.md) (`STH_ferengi_story.2006`) - from option 2
- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2010.md) (`STH_ferengi_story.2010`) - from option 1
- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2011.md) (`STH_ferengi_story.2011`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2000.md) (`STH_ferengi_story.2000`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2000.md) (`STH_ferengi_story.2000`)
- depth 1: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2001.md) (`STH_ferengi_story.2001`) <- **this event**
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2005.md) (`STH_ferengi_story.2005`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2006.md) (`STH_ferengi_story.2006`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2010.md) (`STH_ferengi_story.2010`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2011.md) (`STH_ferengi_story.2011`)
- depth 3: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2012.md) (`STH_ferengi_story.2012`)
- depth 4: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2013.md) (`STH_ferengi_story.2013`)
- depth 5: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2014.md) (`STH_ferengi_story.2014`)
- depth 6: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2015.md) (`STH_ferengi_story.2015`)
- depth 7: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2016.md) (`STH_ferengi_story.2016`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
