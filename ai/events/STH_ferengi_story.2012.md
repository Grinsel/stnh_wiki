# Global Tongo Championship

- **Type:** Event
- **ID:** `STH_ferengi_story.2012`
- **Listed in:** [Events > STH_ferengi_story](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.2012](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.2012)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_story` (faction: ferengi, category: story, 15 events)
- **Title:** Global Tongo Championship (text key `STH_ferengi_story.2012.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferenginar` ([image](https://www.stnewhorizons.org/pictures/ferenginar.webp))
- **Source file:** `STH_ferengi_story_events.txt`

## Description

After several weeks of messages between \[Root.GetRulerTitle\] \[Root.GetRulerName\] and \[Root.Leader.GetHerHis\] secret Tongo advisor on matters as diverse as trade policy, bribe etiquette and Slug-o-Cola preferences, \[Root.GetRulerName\] has been left stunned by the revelation that \[Root.Leader.GetHerHis\] confidant is in fact a female.

Revealing the shocking news in the hope to strike up a romantic relationship, the female \[ferengi_female_rights_leader.GetName\] has placed the \[Root.GetRulerTitle\] in a difficult situation. Accepting \[ferengi_female_rights_leader.GetHerHis\] financial acumen would go against all of \[Root.GetSpeciesName\] orthodoxy, and if discovered could end \[Root.GetRulerName\]'s reign as \[Root.GetRulerTitle\].

## Options (2)

1. Continue the correspondence.
2. Walk away and bribe her not to talk.

## Option 1 of 2: Continue the correspondence.

Button text key: `STH_ferengi_story.2012.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_ferengi_story.2013](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2013.md) after 28 days

### Triggers events

- [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2013.md) (`STH_ferengi_story.2013`)

## Option 2 of 2: Walk away and bribe her not to talk.

Button text key: `STH_ferengi_story.2012.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: more than 99

### Effects

- Small Fixed Energy Cost: **yes**

## Triggered By (2)

Events that fire this event:

- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2010.md) (`STH_ferengi_story.2010`) - via option 1 "Begin correspondence."
- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2011.md) (`STH_ferengi_story.2011`) - via option 1 "Begin correspondence."

## Triggers (1)

Events this event fires:

- [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2013.md) (`STH_ferengi_story.2013`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2000.md) (`STH_ferengi_story.2000`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2000.md) (`STH_ferengi_story.2000`)
- depth 1: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2001.md) (`STH_ferengi_story.2001`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2005.md) (`STH_ferengi_story.2005`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2006.md) (`STH_ferengi_story.2006`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2010.md) (`STH_ferengi_story.2010`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2011.md) (`STH_ferengi_story.2011`)
- depth 3: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2012.md) (`STH_ferengi_story.2012`) <- **this event**
- depth 4: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2013.md) (`STH_ferengi_story.2013`)
- depth 5: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2014.md) (`STH_ferengi_story.2014`)
- depth 6: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2015.md) (`STH_ferengi_story.2015`)
- depth 7: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2016.md) (`STH_ferengi_story.2016`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
