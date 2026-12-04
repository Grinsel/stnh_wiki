# Defeat at Cheron

- **Type:** Event
- **ID:** `STH_war_story.117`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.117](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.117)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Defeat at Cheron (text key `STH_war_story.117.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_war_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Cheron was worse than a failed strike. It was a trap. The Romulans let Starfleet believe it had found the center of their preparations, then answered with hidden strength just as the attack committed itself. The result is a defeat the enemy will exploit in every embassy and every frontier system.

## Description variant 2 of 2

The assault on \[planet_cheron.GetName\] has failed. Instead of breaking Romulan momentum, Starfleet has been forced back and the political value of the operation lost with it. The Romulans will present this as proof that the Federation overreached, and for a time at least, they will not be wrong.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- Country flag *"cheron_ufp_defeat"* is set

## Options (1)

1. Then the war has become harder than we hoped.

## Option 1 of 1: Then the war has become harder than we hoped.

Button text key: `STH_war_story.117.a`

## Triggered By (1)

Events that fire this event:

- [`STH_war_story.115`](https://www.stnewhorizons.org/ai/events/STH_war_story.115.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_war_story.115`](https://www.stnewhorizons.org/ai/events/STH_war_story.115.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_war_story.115`](https://www.stnewhorizons.org/ai/events/STH_war_story.115.md)
- depth 1: [Vindicated](https://www.stnewhorizons.org/ai/events/STH_war_story.116.md) (`STH_war_story.116`)
- depth 1: [Defeat at Cheron](https://www.stnewhorizons.org/ai/events/STH_war_story.117.md) (`STH_war_story.117`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
