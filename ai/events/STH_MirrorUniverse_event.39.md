# Crush the Rebellion

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.39`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.39](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.39)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Crush the Rebellion (text key `STH_MirrorUniverse_event.39.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_defiant_empire_rebels` ([image](https://www.stnewhorizons.org/pictures/defiant_empire_rebels.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[Root.GetLeaderName\] has been chosen to lead the \[terran_empire.GetName\]'s forces aboard the Defiant to retake the \[coalition_of_hope.Capital.GetName\] system and destroy the Rebellion. Intelligence reports suggest that there is a large fleet in orbit above the planet, but that with the Defiant on their side, they should be able to make quick work of it.

A ground force will then be sent to the surface to either capture or kill the Rebel leaders on the planet, thereby forcing the Rebellion to surrender.

## Options (1)

1. Set course for \[coalition_of_hope.Capital.GetName\]!

## Option 1 of 1: Set course for \[coalition_of_hope.Capital.GetName\]!

Button text key: `STH_MirrorUniverse_event.39.a`

## Triggered By (1)

Events that fire this event:

- [Future Imperfect](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.38.md) (`STH_MirrorUniverse_event.38`) - via option 1 "Time to strike!"

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Future Imperfect](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.38.md) (`STH_MirrorUniverse_event.38`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Future Imperfect](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.38.md) (`STH_MirrorUniverse_event.38`)
- depth 1: [Crush the Rebellion](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.39.md) (`STH_MirrorUniverse_event.39`) <- **this event**
- depth 1: [Bright Future Ahead](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md) (`STH_MirrorUniverse_event.43`)
- depth 2: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.54.md) (`STH_MirrorUniverse_event.54`)
- depth 3: [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.40.md) (`STH_MirrorUniverse_event.40`)
- depth 3: [New Leadership](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.46.md) (`STH_MirrorUniverse_event.46`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
