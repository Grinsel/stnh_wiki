# Lost and Found Part 2

- **Type:** Event
- **ID:** `STH_prodigy.25`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.25](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Lost and Found Part 2 (text key `STH_prodigy.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_crashed_bridge` ([image](https://www.stnewhorizons.org/pictures/prodigy_crashed_bridge.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

Dal and those he gathered reach the bridge of the vessel, which lights up to greet them, the chance to escape before them Dal looks to Gwyn, imploring her to join him.

The young Vau N'Akat warrior slowly shakes her head and taps her communicator.... 'Father I have the ship'.

## Options (1)

1. Attempt to escape.

## Option 1 of 1: Attempt to escape.

Button text key: `STH_prodigy.25.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_prodigy.31](https://www.stnewhorizons.org/ai/events/STH_prodigy.31.md) after 3 days
    - **30:**
      - Trigger event [STH_prodigy.30](https://www.stnewhorizons.org/ai/events/STH_prodigy.30.md) after 3 days
- Set country flag *"prodigy_lostfound_gwyn_betrayed"*
- Set country flag *"prodigy_lostfound_destroyed"*

### Triggers events

- [Prodigy Begins!](https://www.stnewhorizons.org/ai/events/STH_prodigy.30.md) (`STH_prodigy.30`)
- [Prodigy Ends!](https://www.stnewhorizons.org/ai/events/STH_prodigy.31.md) (`STH_prodigy.31`)

### Flags set

`prodigy_lostfound_destroyed`, `prodigy_lostfound_gwyn_betrayed`

## Triggered By (1)

Events that fire this event:

- [Rok-Tahk and Jankom Pog](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) (`STH_prodigy.23`) - via option 1 "The more the merrier!", option 2 "No chance."

## Triggers (2)

Events this event fires:

- [Prodigy Begins!](https://www.stnewhorizons.org/ai/events/STH_prodigy.30.md) (`STH_prodigy.30`) - from option 1
- [Prodigy Ends!](https://www.stnewhorizons.org/ai/events/STH_prodigy.31.md) (`STH_prodigy.31`) - from option 1

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`)
- depth 4: [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`)
- depth 5: [Protostar Escapes to far off Asteroid](https://www.stnewhorizons.org/ai/events/STH_prodigy.7.md) (`STH_prodigy.7`)
- depth 6: [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.20.md) (`STH_prodigy.20`)
- depth 7: [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.21.md) (`STH_prodigy.21`)
- depth 8: [Fugitive Zero](https://www.stnewhorizons.org/ai/events/STH_prodigy.22.md) (`STH_prodigy.22`)
- depth 9: [Rok-Tahk and Jankom Pog](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) (`STH_prodigy.23`)
- depth 10: [Lost and Found Part 2](https://www.stnewhorizons.org/ai/events/STH_prodigy.25.md) (`STH_prodigy.25`) <- **this event**

## Flags set by this event

`prodigy_lostfound_destroyed`, `prodigy_lostfound_gwyn_betrayed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
