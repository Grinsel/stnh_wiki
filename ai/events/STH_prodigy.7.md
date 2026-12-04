# Protostar Escapes to far off Asteroid

- **Type:** Event
- **ID:** `STH_prodigy.7`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.7](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Protostar Escapes to far off Asteroid (text key `STH_prodigy.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_crashed` ([image](https://www.stnewhorizons.org/pictures/prodigy_crashed.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

Captain \[prodigy_hero_leader.GetName\] and their First Officer take their chance to escape knowing that should the USS Protostar return to Earth it would bring about the destruction of \[Root.GetName\].

The duo make it to the ship and forcing their way to a command panel successfully send the Protostar through the still open portal to parts unknown and with it the dangerous weapon hidden onboard.

## Options (1)

1. Are we now safe?

## Option 1 of 1: Are we now safe?

Button text key: `STH_prodigy.7.a`

### Effects

- Trigger event [STH_prodigy.20](https://www.stnewhorizons.org/ai/events/STH_prodigy.20.md) after 360 days (random delay up to 50 days)
- **Target "prodigy hero leader":**
  - +250 Add Experience

### Triggers events

- [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.20.md) (`STH_prodigy.20`)

## Triggered By (1)

Events that fire this event:

- [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`) - via option 3 "Attempt an escape!"

## Triggers (1)

Events this event fires:

- [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.20.md) (`STH_prodigy.20`) - from option 1

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`)
- depth 4: [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`)
- depth 5: [Protostar Escapes to far off Asteroid](https://www.stnewhorizons.org/ai/events/STH_prodigy.7.md) (`STH_prodigy.7`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
