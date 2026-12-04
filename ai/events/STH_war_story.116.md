# Vindicated

- **Type:** Event
- **ID:** `STH_war_story.116`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.116](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.116)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Vindicated (text key `STH_war_story.116.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_earth_war2` ([image](https://www.stnewhorizons.org/pictures/romulan_earth_war_2.webp))
- **Source file:** `STH_war_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The trap at Cheron has closed exactly as planned. By the time Starfleet understood the true disposition of our forces, its strike had already been committed and its confidence shattered. What the Federation hoped would become a turning point has instead become a warning written in wreckage.

## Description variant 2 of 3

The Federation's move on Cheron has failed. Our concentration held long enough to break its strike and send the surviving elements retreating without the decisive success they came seeking. The Star Empire has bloodied Starfleet and regained the initiative.

## Description variant 3 of 3

Cheron has vindicated the Praetor's confidence. Starfleet's attempt to seize the initiative has been broken, and the frontier now speaks of Romulan strength rather than Federation momentum. The war is not over, but the next negotiation will begin in a different political climate.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- Country flag *"cheron_romulan_victory"* is set

## Options (1)

1. The Federation will remember this humiliation.

## Option 1 of 1: The Federation will remember this humiliation.

Button text key: `STH_war_story.116.a`

## Triggered By (1)

Events that fire this event:

- [`STH_war_story.115`](https://www.stnewhorizons.org/ai/events/STH_war_story.115.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_war_story.115`](https://www.stnewhorizons.org/ai/events/STH_war_story.115.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_war_story.115`](https://www.stnewhorizons.org/ai/events/STH_war_story.115.md)
- depth 1: [Vindicated](https://www.stnewhorizons.org/ai/events/STH_war_story.116.md) (`STH_war_story.116`) <- **this event**
- depth 1: [Defeat at Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.117.md) (`STH_war_story.117`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
