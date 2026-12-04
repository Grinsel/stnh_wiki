# STH_prodigy.200

- **Type:** Event
- **ID:** `STH_prodigy.200`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.200](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.200)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `root`
- **Source file:** `STH_prodigy_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - Trigger event [STH_prodigy.4](https://www.stnewhorizons.org/ai/events/STH_prodigy.4.md)

## Triggers (1)

Events this event fires:

- [USS Protostar vanishes in Protowarp Flight](https://www.stnewhorizons.org/ai/events/STH_prodigy.4.md) (`STH_prodigy.4`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`)
- depth 4: [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`)
- depth 5: [Protostar crashes on Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.5.md) (`STH_prodigy.5`)
- depth 6: [USS Protostar vanishes in Protowarp Flight](https://www.stnewhorizons.org/ai/events/STH_prodigy.4.md) (`STH_prodigy.4`)
- depth 7: [`STH_prodigy.200`](https://www.stnewhorizons.org/ai/events/STH_prodigy.200.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
