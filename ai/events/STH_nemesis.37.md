# Out of the Shadows

- **Type:** Event
- **ID:** `STH_nemesis.37`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.37](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.37)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Out of the Shadows (text key `STH_nemesis.37.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_scimitar1` ([image](https://www.stnewhorizons.org/pictures/scimitar1.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

Just as the crew were about to abandon the wait and return to \[Root.capital_scope.GetName\] a massive vessel decloaked in front of \[nemesis_fleet.GetName\]. The massive ship could only be described as a predator, armed to the teeth and built with a single purpose and protected by the most perfect cloak that \[nemesis_leader.GetName\] had ever seen.

The beep beep of the incoming hail rang out in sharp contrast to the overwhelming silence that was on the bridge.

## Options (1)

1. Answer the hail.

## Option 1 of 1: Answer the hail.

Button text key: `STH_nemesis.37.a`

### Effects

- Trigger event [STH_nemesis.38](https://www.stnewhorizons.org/ai/events/STH_nemesis.38.md)

### Triggers events

- [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.38.md) (`STH_nemesis.38`)

## Triggered By (1)

Events that fire this event:

- [Waiting in the Raptors Nest](https://www.stnewhorizons.org/ai/events/STH_nemesis.36.md) (`STH_nemesis.36`) - via option 1 "Continue to wait for a sign..."

## Triggers (1)

Events this event fires:

- [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.38.md) (`STH_nemesis.38`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Waiting in the Raptors Nest](https://www.stnewhorizons.org/ai/events/STH_nemesis.36.md) (`STH_nemesis.36`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Waiting in the Raptors Nest](https://www.stnewhorizons.org/ai/events/STH_nemesis.36.md) (`STH_nemesis.36`)
- depth 1: [Out of the Shadows](https://www.stnewhorizons.org/ai/events/STH_nemesis.37.md) (`STH_nemesis.37`) <- **this event**
- depth 2: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.38.md) (`STH_nemesis.38`)
- depth 3: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.39.md) (`STH_nemesis.39`)
- depth 4: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.40.md) (`STH_nemesis.40`)
- depth 5: [Nemesis - Leader rescued!](https://www.stnewhorizons.org/ai/events/STH_nemesis.41.md) (`STH_nemesis.41`)
- depth 5: [Nemesis - Rescue Failed](https://www.stnewhorizons.org/ai/events/STH_nemesis.42.md) (`STH_nemesis.42`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
