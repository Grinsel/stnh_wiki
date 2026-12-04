# Protostar sent back to \[Root.GetName\]

- **Type:** Event
- **ID:** `STH_prodigy.9`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.9](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Protostar sent back to \[Root.GetName\] (text key `STH_prodigy.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_protostar` ([image](https://www.stnewhorizons.org/pictures/protostar.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

The Vau N'Akat's plan is quickly put into effect, with the Protostar sent back through the wormhole and sent on a direct course for the very centre of \[Root.GetName\] carrying the Construct program and its ability to remote hijack friendly vessels and turn them against their former masters.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Trigger event [STH_prodigy.10](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) after 3 days (random delay up to 1 days)

### Triggers events

- [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)

## Triggered By (1)

Events that fire this event:

- [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`) - via option 4 "Accept their fate."

## Triggers (1)

Events this event fires:

- [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`) - from option 1

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
