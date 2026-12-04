# Cube Destruction Emergency Protocol

- **Type:** Event
- **ID:** `STH_borg.9101`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9101](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Cube Destruction Emergency Protocol (text key `STH_borg.9101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgSphere2` ([image](https://www.stnewhorizons.org/pictures/borgSphere2.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

The destruction of Cube \[FromFrom.GetName\] has activated the emergency Sphere ejection protocol.

Sphere designation \[borgSphereTemp.GetName\] is now active.

## Options (1)

1. Resistance is Futile.

## Option 1 of 1: Resistance is Futile.

Button text key: `STH_borg.9101.a`

## Triggered By (1)

Events that fire this event:

- [`STH_borg.9100`](https://www.stnewhorizons.org/ai/events/STH_borg.9100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_borg.9100`](https://www.stnewhorizons.org/ai/events/STH_borg.9100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.9100`](https://www.stnewhorizons.org/ai/events/STH_borg.9100.md)
- depth 1: [Cube Destruction Emergency Protocol](https://www.stnewhorizons.org/ai/events/STH_borg.9101.md) (`STH_borg.9101`) <- **this event**
- depth 1: [A Sphere emerges!](https://www.stnewhorizons.org/ai/events/STH_borg.9102.md) (`STH_borg.9102`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
