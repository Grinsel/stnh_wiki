# Augmented Realities

- **Type:** Event
- **ID:** `STH_federation_story.15`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.15](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Augmented Realities (text key `STH_federation_story.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_Augments2` ([image](https://www.stnewhorizons.org/pictures/augments2.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The debris contains a number of computer cores relatively unscathed from the destruction of the enemy fleet. Engineering teams are able to quickly piece together that the fleet was being commanded by a group calling themselves the Khanate, an apparent reference to Khan Noonien Singh of the late twentieth century's Great Khanate.

The group of genetically engineering Human Augments was seeking to acquire more embryos preserved from the Eugenic War to bolster their numbers before striking out to claim a world of their own.

The destruction of their stolen alien fleet seems to have ended these ambitions.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"cold_storage_finished"*

## Options (1)

1. A disaster averted.

## Option 1 of 1: A disaster averted.

Button text key: `STH_federation_story.15.a`

### Effects

- Small Fixed Minerals Reward: **yes**
- **Very Small Scaling Research Reward:**
  - Research Type: Engineering Research
- **Medium Scaling Research Reward:**
  - Research Type: Society Research

## Triggered By (1)

Events that fire this event:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.5.md) (`STH_federation_story.5`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.5.md) (`STH_federation_story.5`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.5.md) (`STH_federation_story.5`)
- depth 1: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.15.md) (`STH_federation_story.15`) <- **this event**

## Flags set by this event

`cold_storage_finished`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
