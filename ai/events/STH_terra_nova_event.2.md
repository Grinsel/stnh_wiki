# Terra Nova

- **Type:** Event
- **ID:** `STH_terra_nova_event.2`
- **Listed in:** [Events > STH_terra_nova_event](https://www.stnewhorizons.org/ai/events/groups/sth-terra-nova-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.2](https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_terra_nova_event` (faction: generic, category: anomaly, 21 events)
- **Title:** Terra Nova (text key `STH_terra_nova_event.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_terra_nova_1` ([image](https://www.stnewhorizons.org/pictures/terraNova1.webp))
- **Source file:** `STH_anomaly_terraNova.txt`

## Description

Despite upholding eagerness to explore the planet from the crew, Captain \[Root.GetLeaderName\] orders the \[Root.GetFleetName\] to proceed to its next survey target.

## Options (1)

1. Continue our survey of the system.

## Option 1 of 1: Continue our survey of the system.

Button text key: `STH_terra_nova_event.2.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_terra_nova_event.201](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.201.md) after 1 days
    - **30:**
      - Trigger event [STH_terra_nova_event.202](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.202.md) after 60 days (random delay up to 30 days)

### Triggers events

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.201.md) (`STH_terra_nova_event.201`)
- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.202.md) (`STH_terra_nova_event.202`)

## Triggered By (1)

Events that fire this event:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`) - via option 1 "Some mysteries should remain mysteries."

## Triggers (2)

Events this event fires:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.201.md) (`STH_terra_nova_event.201`) - from option 1
- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.202.md) (`STH_terra_nova_event.202`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`)
- depth 1: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`)
- depth 2: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.2.md) (`STH_terra_nova_event.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
