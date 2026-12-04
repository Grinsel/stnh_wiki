# USS Protostar vanishes in Protowarp Flight

- **Type:** Event
- **ID:** `STH_prodigy.4`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.4](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** USS Protostar vanishes in Protowarp Flight (text key `STH_prodigy.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_wormhole` ([image](https://www.stnewhorizons.org/pictures/prodigy_wormhole.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

In concerning news, the USS Protostar has vanished while undertaking its first Proto-warp jump, our long-range scans cannot find any evidence of debris or signs from the Protostar's small crew.

We can however see signs of a small temporal anomaly that appeared briefly following the disappearance of the ship.

## Options (1)

1. This is a mystery.

## Option 1 of 1: This is a mystery.

Button text key: `STH_prodigy.4.a`

### Effects

- **The leader:**
  - +150 Add Experience
  - Remember this globally as target *"prodigy_hero_leader"*
  - Exile leader as: prodigy_hero_leader
- **The owner:**
  - Trigger event [STH_prodigy.5](https://www.stnewhorizons.org/ai/events/STH_prodigy.5.md) after 3 days
- Delete Ship: This

### Triggers events

- [Protostar crashes on Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.5.md) (`STH_prodigy.5`)

## Triggered By (2)

Events that fire this event:

- [`STH_prodigy.1`](https://www.stnewhorizons.org/ai/events/STH_prodigy.1.md) - via its own effects (not a specific option)
- [`STH_prodigy.200`](https://www.stnewhorizons.org/ai/events/STH_prodigy.200.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Protostar crashes on Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.5.md) (`STH_prodigy.5`) - from option 1

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`)
- depth 4: [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`)
- depth 5: [Protostar crashes on Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.5.md) (`STH_prodigy.5`)
- depth 6: [USS Protostar vanishes in Protowarp Flight](https://www.stnewhorizons.org/ai/events/STH_prodigy.4.md) (`STH_prodigy.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
