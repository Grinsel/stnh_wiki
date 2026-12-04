# A structure found on the planet's surface

- **Type:** Event
- **ID:** `STH_the_royale.11`
- **Listed in:** [Events > STH_the_royale](https://www.stnewhorizons.org/ai/events/groups/sth-the-royale.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.11](https://www.stnewhorizons.org/events.html?namespace=STH_the_royale&selectedEvent=STH_the_royale.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_the_royale` (faction: generic, category: anomaly, 19 events)
- **Title:** A structure found on the planet's surface (text key `STH_the_royale.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_structure_on_the_surface1` ([image](https://www.stnewhorizons.org/pictures/structure_on_the_surface1.webp))
- **Source file:** `STH_anomaly_the_royale.txt`

## Description

While analysing the old ship debris in orbit of \[FromFrom.GetName\] our scans have picked up some kind of structure on the planets surface with an atmosphere inside of it noticeably different from the planet's and a lot more friendly for us. However our scans cannot penetrate the walls of the structure to reveal what exactly is inside of it. What should we do?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **yes**
- **The leader:**
  - Remember this as target *"the_royal_leader"*
- *Log: "STH_the_royale.11 fired.\[Root.GetName\]"*

## Options (2)

1. Send an away team to find out what is inside.
2. Leave orbit.

## Option 1 of 2: Send an away team to find out what is inside.

Button text key: `STH_the_royale.11.a`

### Effects

- Trigger event [STH_the_royale.12](https://www.stnewhorizons.org/ai/events/STH_the_royale.12.md) after 10 days

### Triggers events

- [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.12.md) (`STH_the_royale.12`)

## Option 2 of 2: Leave orbit.

Button text key: `STH_the_royale.11.b`

### Effects

- **The fleet:**
  - Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The structure on the surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.12.md) (`STH_the_royale.12`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_the_royale.1`](https://www.stnewhorizons.org/ai/events/STH_the_royale.1.md)
- depth 1: [A structure found on the planet's surface](https://www.stnewhorizons.org/ai/events/STH_the_royale.11.md) (`STH_the_royale.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
