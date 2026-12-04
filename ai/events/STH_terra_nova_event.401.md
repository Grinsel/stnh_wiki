# Terra Nova

- **Type:** Event
- **ID:** `STH_terra_nova_event.401`
- **Listed in:** [Events > STH_terra_nova_event](https://www.stnewhorizons.org/ai/events/groups/sth-terra-nova-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.401](https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.401)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_terra_nova_event` (faction: generic, category: anomaly, 21 events)
- **Title:** Terra Nova (text key `STH_terra_nova_event.401.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_terra_nova_2` ([image](https://www.stnewhorizons.org/pictures/terraNova2.webp))
- **Source file:** `STH_anomaly_terraNova.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Captain arrives back at the shuttle with the remaining members of the away team. On the flight up to the \[Root.GetFleetName\] the team describe what they found in the communications relay, while \[Root.GetLeaderName\] analyses a detailed scan of the life form encountered. It's Human.

The Captain ponders the options available to recover the Security Officer from the surface.

**Condition** (this text is used if):

- **The owner:**
  - Has Transporters: **no**

## Description variant 2 of 2

The Captain arrives back at the transporter room with the remaining members of the away team. Before transporting back to the \[Root.GetFleetName\] the team describe what they found in the communications relay, while \[Root.GetLeaderName\] analyses a detailed scan of the life form encountered. It's Human.

The Captain ponders the options available to recover the Security Officer from the surface.

**Condition** (this text is used if):

- **The owner:**
  - Has Transporters: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"leader"*

## Options (2)

1. Attempt to negotiate.
2. Prepare an assault.

## Option 1 of 2: Attempt to negotiate.

Button text key: `STH_terra_nova_event.401.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_terra_nova_event.4001](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4001.md) after 35 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x1000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4001.md) (`STH_terra_nova_event.4001`)

## Option 2 of 2: Prepare an assault.

Button text key: `STH_terra_nova_event.401.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_terra_nova_event.4002](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4002.md) after 35 days

### Triggers events

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4002.md) (`STH_terra_nova_event.4002`)

## Triggered By (1)

Events that fire this event:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4.md) (`STH_terra_nova_event.4`) - via option 1 "Who were they?"

## Triggers (2)

Events this event fires:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4001.md) (`STH_terra_nova_event.4001`) - from option 1
- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4002.md) (`STH_terra_nova_event.4002`) - from option 2

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`)
- depth 1: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`)
- depth 2: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) (`STH_terra_nova_event.3`)
- depth 3: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4.md) (`STH_terra_nova_event.4`)
- depth 4: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.401.md) (`STH_terra_nova_event.401`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
