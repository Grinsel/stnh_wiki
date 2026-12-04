# Lost and Found

- **Type:** Event
- **ID:** `STH_prodigy.20`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.20](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Lost and Found (text key `STH_prodigy.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_crashed` ([image](https://www.stnewhorizons.org/pictures/prodigy_crashed.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

On the remote slave-mining asteroid of Tars Lamora, the cruel overlord known only as The Diviner holds sway over his prisoners and slaves, using them to dig for a treasure greater than minerals.

Amongst all the slaves one young adventurer, named Dal R'El makes an amazing discovery... an abandoned Starship.

## Options (2)

1. What could this mean?
2. Some things should remain hidden.

## Option 1 of 2: What could this mean?

Button text key: `STH_prodigy.20.a`

### Effects

- Trigger event [STH_prodigy.21](https://www.stnewhorizons.org/ai/events/STH_prodigy.21.md) after 3 days

### Triggers events

- [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.21.md) (`STH_prodigy.21`)

## Option 2 of 2: Some things should remain hidden.

Button text key: `STH_prodigy.20.b`

## Triggered By (1)

Events that fire this event:

- [Protostar Escapes to far off Asteroid](https://www.stnewhorizons.org/ai/events/STH_prodigy.7.md) (`STH_prodigy.7`) - via option 1 "Are we now safe?"

## Triggers (1)

Events this event fires:

- [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.21.md) (`STH_prodigy.21`) - from option 1

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`)
- depth 4: [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`)
- depth 5: [Protostar Escapes to far off Asteroid](https://www.stnewhorizons.org/ai/events/STH_prodigy.7.md) (`STH_prodigy.7`)
- depth 6: [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.20.md) (`STH_prodigy.20`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
