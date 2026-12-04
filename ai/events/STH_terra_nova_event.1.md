# Terra Nova

- **Type:** Event
- **ID:** `STH_terra_nova_event.1`
- **Listed in:** [Events > STH_terra_nova_event](https://www.stnewhorizons.org/ai/events/groups/sth-terra-nova-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_terra_nova_event` (faction: generic, category: anomaly, 21 events)
- **Title:** Terra Nova (text key `STH_terra_nova_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_terra_nova_1` ([image](https://www.stnewhorizons.org/pictures/terraNova1.webp))
- **Source file:** `STH_anomaly_terraNova.txt`

## Description

Captain \[Root.GetLeaderName\] turns to the Communication Officer and asks her to open a channel to the surface.

The hails to the lost colony are met with silence and no reply is received.

Captain \[Root.GetLeaderName\] consults with the Science Officer requesting analysis:

'There are no biosigns, but the colony appears to be intact. Sensors also detect low levels of surface radiation.'

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Carrier Flag: STH Terra Flag

## Options (2)

1. Some mysteries should remain mysteries.
2. Assemble an away team.

## Option 1 of 2: Some mysteries should remain mysteries.

Button text key: `STH_terra_nova_event.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_terra_nova_event.2](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.2.md) after 2 days

### Triggers events

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.2.md) (`STH_terra_nova_event.2`)

## Option 2 of 2: Assemble an away team.

Button text key: `STH_terra_nova_event.1.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_terra_nova_event.3](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) after 15 days

### Triggers events

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) (`STH_terra_nova_event.3`)

## Triggered By (1)

Events that fire this event:

- [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`) - via option 1 "Investigate further."

## Triggers (2)

Events this event fires:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.2.md) (`STH_terra_nova_event.2`) - from option 1
- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) (`STH_terra_nova_event.3`) - from option 2

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`)
- depth 1: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
