# Crossing the Breach

- **Type:** Event
- **ID:** `arkship.885`
- **Listed in:** [Events > arkship](https://www.stnewhorizons.org/ai/events/groups/arkship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.885](https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.885)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `arkship` (faction: generic, category: misc, 15 events)
- **Title:** Crossing the Breach (text key `arkship.885.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_nomad_default` ([image](https://www.stnewhorizons.org/pictures/nomad_default.webp))
- **Source file:** `nomads_arkship_events.txt`

## Description

Our presence in \[from.solar_system.GetName\] has been detected, and the \[from.solar_system.Owner.GetName\] empire is monitoring our movements with growing suspicion.

Following tense diplomatic exchanges, they have demanded that we depart their territory or face the reprisals.

## Options (1)

1. We should consider moving on.

## Option 1 of 1: We should consider moving on.

Button text key: `arkship.885.a`

## Triggered By (1)

Events that fire this event:

- [`arkship.880`](https://www.stnewhorizons.org/ai/events/arkship.880.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`arkship.880`](https://www.stnewhorizons.org/ai/events/arkship.880.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`arkship.880`](https://www.stnewhorizons.org/ai/events/arkship.880.md)
- depth 1: [Crossing the Breach](https://www.stnewhorizons.org/ai/events/arkship.885.md) (`arkship.885`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
