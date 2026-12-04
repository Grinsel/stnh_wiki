# Augmented Realities

- **Type:** Event
- **ID:** `STH_federation_story.17`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.17](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Augmented Realities (text key `STH_federation_story.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_Augments3` ([image](https://www.stnewhorizons.org/pictures/augments3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Are you sure you wish to become \[augment_khanate.GetName\]? This action is not reversible.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"cold_storage_finished"*

## Options (2)

1. Remain as \[Root.GetName\].
2. Become Augment Khanate.

## Option 1 of 2: Remain as \[Root.GetName\].

Button text key: `STH_federation_story.17.a`

## Option 2 of 2: Become Augment Khanate.

Button text key: `STH_federation_story.17.b`

### Effects

- **Target "augment khanate":**
  - Set Player: Root

## Triggered By (1)

Events that fire this event:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.14.md) (`STH_federation_story.14`) - via option 2 "Become Augment Khanate."

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`)
- depth 1: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.2.md) (`STH_federation_story.2`)
- depth 2: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.3.md) (`STH_federation_story.3`)
- depth 3: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.8.md) (`STH_federation_story.8`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.9.md) (`STH_federation_story.9`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.14.md) (`STH_federation_story.14`)
- depth 6: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.17.md) (`STH_federation_story.17`) <- **this event**

## Flags set by this event

`cold_storage_finished`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
