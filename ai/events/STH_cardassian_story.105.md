# Ancient Contact

- **Type:** Event
- **ID:** `STH_cardassian_story.105`
- **Listed in:** [Events > STH_cardassian_story](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.105](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_story` (faction: cardassian, category: story, 21 events)
- **Title:** Ancient Contact (text key `STH_cardassian_story.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoran_lightship` ([image](https://www.stnewhorizons.org/pictures/bajoran_lightship.webp))
- **Source file:** `STH_cardassian_story_events.txt`

## Description

According to the legends, centuries ago the ancient \[Root.GetSpeciesNamePlural\] used wooden ships to explore other planets.

Many \[Root.GetSpeciesNamePlural\] believe that one of these ships could have made it all the way to Cardassia. Of course, for a long time \[cardassian_country.GetSpeciesNamePlural\] have called it nothing but a fairy tale.

It is hard to tell, what exactly have changed their minds, but an official envoy from \[cardassian_country.GetName\] has notified \[Root.GetRulerTitle\] \[Root.GetRulerName\] that a \[cardassian_country.GetAdj\] archaeological team has recently discovered an ancient crash site that contains the remnants of one of the \[Root.GetAdj\] vessels.

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `STH_cardassian_story.105.a`

**Tooltip:** *Perhaps they are not so bad after all...* (key `STH_cardassian_story.105.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - *Log: "STH_cardassian_story.105: ancient contact bajorans notified"*

## Triggered By (1)

Events that fire this event:

- [Ancient Contact](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.102.md) (`STH_cardassian_story.102`) - via option 1 "Notify Bajor."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Ancient Contact](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.102.md) (`STH_cardassian_story.102`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ancient Contact](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.102.md) (`STH_cardassian_story.102`)
- depth 1: [Ancient Contact](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.105.md) (`STH_cardassian_story.105`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
