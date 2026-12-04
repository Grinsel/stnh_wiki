# De-assimilation

- **Type:** Event
- **ID:** `STH_borg.303`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.303](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.303)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** De-assimilation (text key `STH_borg.303.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgPlanet1` ([image](https://www.stnewhorizons.org/pictures/borgPlanet1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

\[From.GetName\] forces have conquered \[FROMFROM.GetName\] from the Collective and returned it to the \[Root.GetName\]. The challenge of handling the remaining drones on the planet is immense.

## Options (1)

1. \[FROMFROM.GetName\] returned to \[ROOT.GetName\].

## Option 1 of 1: \[FROMFROM.GetName\] returned to \[ROOT.GetName\].

Button text key: `STH_borg.303.a`

## Triggered By (1)

Events that fire this event:

- [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.301.md) (`STH_borg.301`) - via option 2 "\[FROMFROM.GetName\] returned to \[FROM.GetName\]."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_borg.300`](https://www.stnewhorizons.org/ai/events/STH_borg.300.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.300`](https://www.stnewhorizons.org/ai/events/STH_borg.300.md)
- depth 1: [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.301.md) (`STH_borg.301`)
- depth 1: [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.302.md) (`STH_borg.302`)
- depth 2: [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.303.md) (`STH_borg.303`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
