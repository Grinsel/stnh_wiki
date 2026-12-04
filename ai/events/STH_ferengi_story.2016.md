# Females and Profits

- **Type:** Event
- **ID:** `STH_ferengi_story.2016`
- **Listed in:** [Events > STH_ferengi_story](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.2016](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.2016)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_story` (faction: ferengi, category: story, 15 events)
- **Title:** Females and Profits (text key `STH_ferengi_story.2016.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferenginar` ([image](https://www.stnewhorizons.org/pictures/ferenginar.webp))
- **Source file:** `STH_ferengi_story_events.txt`

## Description

\[ferengi_female_rights_leader.GetName\]'s influence with \[Root.GetRulerTitle\] \[Root.GetRulerName\] has progressed to the point that \[Root.GetRulerName\] has been convinced of the benefits from allowing both genders access to employment and profit.

The only question remains whether the unrest from more traditional \[Root.GetSpeciesName\] would outweigh the financial benefits.

## Options (2)

1. Double the labour market!
2. Females and finances don't mix...

## Option 1 of 2: Double the labour market!

Button text key: `STH_ferengi_story.2016.a`

### Effects

- **Set Policy:**
  - Policy: Gender Rights Policy
  - Option: Gender Equality
  - Cooldown: **no**
- **Activate Saved Leader:**
  - Key: Ferengi Female Rights Leader

## Option 2 of 2: Females and finances don't mix...

Button text key: `STH_ferengi_story.2016.b`

## Triggered By (1)

Events that fire this event:

- [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2015.md) (`STH_ferengi_story.2015`) - via option 1 "Pockets can hold profits..."

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2000.md) (`STH_ferengi_story.2000`); this event is at depth 7.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2000.md) (`STH_ferengi_story.2000`)
- depth 1: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2001.md) (`STH_ferengi_story.2001`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2005.md) (`STH_ferengi_story.2005`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2006.md) (`STH_ferengi_story.2006`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2010.md) (`STH_ferengi_story.2010`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2011.md) (`STH_ferengi_story.2011`)
- depth 3: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2012.md) (`STH_ferengi_story.2012`)
- depth 4: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2013.md) (`STH_ferengi_story.2013`)
- depth 5: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2014.md) (`STH_ferengi_story.2014`)
- depth 6: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2015.md) (`STH_ferengi_story.2015`)
- depth 7: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2016.md) (`STH_ferengi_story.2016`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
