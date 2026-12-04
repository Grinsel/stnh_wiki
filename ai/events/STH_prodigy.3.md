# USS Protostar Destroyed

- **Type:** Event
- **ID:** `STH_prodigy.3`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.3](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** USS Protostar Destroyed (text key `STH_prodigy.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

Our long-range scans have picked up the debris from a small starship that appears to have exited Proto-Warp under an emergency, the ship can only be the USS Protostar, which was testing the new drive system.

There are no signs of any survivors from the ship and all remaining black box information has been passed back to Starfleet Engineering to attempt to prevent a repeat of this tragedy.

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_prodigy.3.a`

### Effects

- Destroy Ship: This

## Triggered By (1)

Events that fire this event:

- [`STH_prodigy.1`](https://www.stnewhorizons.org/ai/events/STH_prodigy.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`)
- depth 4: [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`)
- depth 5: [Protostar crashes on Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.5.md) (`STH_prodigy.5`)
- depth 6: [USS Protostar vanishes in Protowarp Flight](https://www.stnewhorizons.org/ai/events/STH_prodigy.4.md) (`STH_prodigy.4`)
- depth 7: [`STH_prodigy.1`](https://www.stnewhorizons.org/ai/events/STH_prodigy.1.md)
- depth 8: [USS Protostar Destroyed](https://www.stnewhorizons.org/ai/events/STH_prodigy.3.md) (`STH_prodigy.3`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
