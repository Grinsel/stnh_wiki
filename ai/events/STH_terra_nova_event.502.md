# Terra Nova

- **Type:** Event
- **ID:** `STH_terra_nova_event.502`
- **Listed in:** [Events > STH_terra_nova_event](https://www.stnewhorizons.org/ai/events/groups/sth-terra-nova-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.502](https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.502)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_terra_nova_event` (faction: generic, category: anomaly, 21 events)
- **Title:** Terra Nova (text key `STH_terra_nova_event.502.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_terra_nova_3` ([image](https://www.stnewhorizons.org/pictures/terraNova3.webp))
- **Source file:** `STH_anomaly_terraNova.txt`

## Description

The Captain and the Medical Officer head to the surface to retrieve the body of the dead Security Officer. Upon arrival they are able to locate the entrance to the cavern complex and navigate it to a room where the Security Officer's body has been left.

The Captain shouts out.

'Lets try to negotiate, no more bloodshed today!'

The Novans emerge, and accepting the peaceful intentions agree, bringing the captain to a large cavern deep in the tunnels.

After hours of negotiation, Captain \[Root.GetLeaderName\] is able to convince the Novans - as they call themselves - to trust the crew of the \[Root.GetFleetName\].

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_terra_nova_event.502.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 1000`
        - Global flag *"STH_canon_mode_on"* is set
      - Trigger event [STH_terra_nova_event.5021](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5021.md) after 30 days
    - **25:**
      - Trigger event [STH_terra_nova_event.5022](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5022.md) after 30 days
    - **25:**
      - Trigger event [STH_terra_nova_event.5023](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5023.md) after 30 days

### Triggers events

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5021.md) (`STH_terra_nova_event.5021`)
- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5022.md) (`STH_terra_nova_event.5022`)
- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5023.md) (`STH_terra_nova_event.5023`)

## Triggered By (1)

Events that fire this event:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5.md) (`STH_terra_nova_event.5`) - via option 2 "Attempt to negotiate."

## Triggers (3)

Events this event fires:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5021.md) (`STH_terra_nova_event.5021`) - from option 1
- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5022.md) (`STH_terra_nova_event.5022`) - from option 1
- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5023.md) (`STH_terra_nova_event.5023`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`)
- depth 1: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`)
- depth 2: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) (`STH_terra_nova_event.3`)
- depth 3: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5.md) (`STH_terra_nova_event.5`)
- depth 4: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.502.md) (`STH_terra_nova_event.502`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
