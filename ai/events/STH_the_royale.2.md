# A structure found on the planet's surface

- **Type:** Event
- **ID:** `STH_the_royale.2`
- **Listed in:** [Events > STH_the_royale](https://www.stnewhorizons.org/ai/events/groups/sth-the-royale.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.2](https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_the_royale` (faction: generic, category: anomaly, 19 events)
- **Title:** A structure found on the planet's surface (text key `STH_the_royale.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_structure_on_the_surface1` ([image](https://www.stnewhorizons.org/pictures/structure_on_the_surface1.webp))
- **Source file:** `STH_anomaly_the_royale.txt`

## Description

The analysis of the old ship debris turns up to be parts from an old Earth space ship. In addition some kind of structure is also detected on the surface of \[FromFrom.GetName\] with an atmosphere inside of it noticeably different from the planet's. However our scans cannot penetrate the walls of the structure to reveal what is inside of it. What should we do?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **yes**
- **The leader:**
  - Remember this as target *"the_royal_leader"*
- *Log: "STH_the_royale.2 fired.\[Root.GetName\] human"*

## Options (2)

1. Send an away team to find out what is inside.
2. Leave orbit.

## Option 1 of 2: Send an away team to find out what is inside.

Button text key: `STH_the_royale.2.a`

### Effects

- Trigger event [STH_the_royale.3](https://www.stnewhorizons.org/ai/events/STH_the_royale.3.md) after 10 days

### Triggers events

- [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.3.md) (`STH_the_royale.3`)

## Option 2 of 2: Leave orbit.

Button text key: `STH_the_royale.2.b`

### Effects

- **The fleet:**
  - Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.3.md) (`STH_the_royale.3`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md)
- depth 1: [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.2.md) (`STH_the_royale.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
