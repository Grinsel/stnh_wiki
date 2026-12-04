# Borg Defeated on \[borg_planet_target.GetName\]

- **Type:** Event
- **ID:** `STH_borg_story.70`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.70](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.70)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Borg Defeated on \[borg_planet_target.GetName\] (text key `STH_borg_story.70.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgExplosion` ([image](https://www.stnewhorizons.org/pictures/borg_explosion.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

The Borg have been defeated on \[borg_planet_target.GetName\]. This is a major defeat for the Borg Collective and a masterful victory for the \[borg_target_invasion.GetName\].

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (2)

Events that fire this event:

- [\[borg_planet_target.GetName\] Successfully Defended](https://www.stnewhorizons.org/ai/events/STH_borg_story.68.md) (`STH_borg_story.68`) - via option 1 "Understood."
- [\[borg_planet_target.GetName\] Successfully Defended](https://www.stnewhorizons.org/ai/events/STH_borg_story.129.md) (`STH_borg_story.129`) - via option 1 "Understood."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [\[borg_planet_target.GetName\] Successfully Defended](https://www.stnewhorizons.org/ai/events/STH_borg_story.68.md) (`STH_borg_story.68`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[borg_planet_target.GetName\] Successfully Defended](https://www.stnewhorizons.org/ai/events/STH_borg_story.68.md) (`STH_borg_story.68`)
- depth 1: [Assimilation of \[borg_planet_target.GetName\] Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.69.md) (`STH_borg_story.69`)
- depth 1: [Borg Defeated on \[borg_planet_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.70.md) (`STH_borg_story.70`) <- **this event**
- depth 2: [\[borg_planet_target.GetName\] Successfully Defended](https://www.stnewhorizons.org/ai/events/STH_borg_story.129.md) (`STH_borg_story.129`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
