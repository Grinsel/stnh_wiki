# Planetary Investigation Complete

- **Type:** Event
- **ID:** `STH_undine_story.55`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.55](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Planetary Investigation Complete (text key `STH_undine_story.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

Our Bioship has completed its investigation bringing us that much closer to understanding these strange aliens and bringing our devastating purge upon their unclean worlds.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set

## Options (1)

1. The Weak Shall Perish

## Option 1 of 1: The Weak Shall Perish

Button text key: `STH_weak_shall_perish`

### Effects

- Set country flag *"undine_planet_inv_3"*
- ***Behind the scenes:***
  - Trigger event [STH_undine_story.58](https://www.stnewhorizons.org/ai/events/STH_undine_story.58.md)

### Triggers events

- [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.58.md) (`STH_undine_story.58`)

### Flags set

`undine_planet_inv_3`

## Triggers (1)

Events this event fires:

- [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.58.md) (`STH_undine_story.58`) - from option 1

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`)
- depth 2: [`STH_fix.29`](https://www.stnewhorizons.org/ai/events/STH_fix.29.md)
- depth 3: [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) (`STH_undine_story.59`)
- depth 4: [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.58.md) (`STH_undine_story.58`)
- depth 5: [Planetary Investigation Complete](https://www.stnewhorizons.org/ai/events/STH_undine_story.55.md) (`STH_undine_story.55`) <- **this event**

## Flags set by this event

`undine_planet_inv_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
