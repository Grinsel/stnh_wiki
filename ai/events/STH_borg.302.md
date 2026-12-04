# De-assimilation

- **Type:** Event
- **ID:** `STH_borg.302`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.302](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.302)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** De-assimilation (text key `STH_borg.302.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgPlanet1` ([image](https://www.stnewhorizons.org/pictures/borgPlanet1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Our forces have conquered \[FROMFROM.GetName\] from the Collective, but the challenge of handling the remaining drones on the planet is immense.

## Options (1)

1. \[FROMFROM.GetName\] claimed by \[ROOT.GetName\].

## Option 1 of 1: \[FROMFROM.GetName\] claimed by \[ROOT.GetName\].

Button text key: `STH_borg.301.a`

### Effects

- **The source's source:**
  - Transfer ownership to: The root scope

## Triggered By (1)

Events that fire this event:

- [`STH_borg.300`](https://www.stnewhorizons.org/ai/events/STH_borg.300.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_borg.300`](https://www.stnewhorizons.org/ai/events/STH_borg.300.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.300`](https://www.stnewhorizons.org/ai/events/STH_borg.300.md)
- depth 1: [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.301.md) (`STH_borg.301`)
- depth 1: [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.302.md) (`STH_borg.302`) <- **this event**
- depth 2: [De-assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.303.md) (`STH_borg.303`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
