# A Sphere emerges!

- **Type:** Event
- **ID:** `STH_borg.9102`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9102](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** A Sphere emerges! (text key `STH_borg.9102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgSphere2` ([image](https://www.stnewhorizons.org/pictures/borgSphere2.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

As the debris from the Borg Cube clears, a smaller Borg Sphere emerges from the destruction of the Cube and enters the battle.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [`STH_borg.9100`](https://www.stnewhorizons.org/ai/events/STH_borg.9100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_borg.9100`](https://www.stnewhorizons.org/ai/events/STH_borg.9100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.9100`](https://www.stnewhorizons.org/ai/events/STH_borg.9100.md)
- depth 1: [Cube Destruction Emergency Protocol](https://www.stnewhorizons.org/ai/events/STH_borg.9101.md) (`STH_borg.9101`)
- depth 1: [A Sphere emerges!](https://www.stnewhorizons.org/ai/events/STH_borg.9102.md) (`STH_borg.9102`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
