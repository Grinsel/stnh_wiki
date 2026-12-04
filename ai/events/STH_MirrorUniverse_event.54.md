# The Mirror Darkens

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.54`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.54](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.54)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** The Mirror Darkens (text key `STH_MirrorUniverse_event.54.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Despite the loss of our most powerful ship and its crew to the Tholians, \[defiant_leader.GetName\] has gained valuable experience as we progress into this new era of prosperity.

## Options (1)

1. Long live the Empire!

## Option 1 of 1: Long live the Empire!

Button text key: `STH_MirrorUniverse_event.54.a`

### Effects

- **Target "defiant leader":**
  - +1000 Add Experience

## Triggered By (3)

Events that fire this event:

- [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.40.md) (`STH_MirrorUniverse_event.40`) - via option 1 "Victory is ours!"
- [Bright Future Ahead](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md) (`STH_MirrorUniverse_event.43`) - via option 1 "Good times ahead!"
- [New Leadership](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.46.md) (`STH_MirrorUniverse_event.46`) - via option 1 "Good times ahead!"

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Future Imperfect](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.38.md) (`STH_MirrorUniverse_event.38`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Future Imperfect](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.38.md) (`STH_MirrorUniverse_event.38`)
- depth 1: [Crush the Rebellion](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.39.md) (`STH_MirrorUniverse_event.39`)
- depth 1: [Bright Future Ahead](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md) (`STH_MirrorUniverse_event.43`)
- depth 2: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.54.md) (`STH_MirrorUniverse_event.54`) <- **this event**
- depth 3: [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.40.md) (`STH_MirrorUniverse_event.40`)
- depth 3: [New Leadership](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.46.md) (`STH_MirrorUniverse_event.46`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
