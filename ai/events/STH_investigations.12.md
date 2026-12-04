# Ship being pulled into Black Hole

- **Type:** Event
- **ID:** `STH_investigations.12`
- **Listed in:** [Events > STH_investigations](https://www.stnewhorizons.org/ai/events/groups/sth-investigations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.12](https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.12)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_investigations` (faction: generic, category: misc, 15 events)
- **Title:** Ship being pulled into Black Hole (text key `STH_investigations.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_blackHole` ([image](https://www.stnewhorizons.org/pictures/blackHole.webp))
- **Source file:** `STH_investigation_events.txt`

## Description

The \[investigating_ship.GetName\] has been caught in the pull from the Black Hole and is unable to escape, if they get pulled any closer to the event horizon they will be destroyed.

The Chief engineer recommends diverting full power to the engines.

## Options (2)

1. Divert all power to the engines.
2. Keep pushing the engines.

## Option 1 of 2: Divert all power to the engines.

Button text key: `STH_investigations.12.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Energy Credits: Amount: at least 500

### Effects

- **The owner:**
  - Large Fixed Energy Cost: **yes**
- Trigger event [STH_investigations.14](https://www.stnewhorizons.org/ai/events/STH_investigations.14.md) after 2 days

### Triggers events

- [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_investigations.14.md) (`STH_investigations.14`)

## Option 2 of 2: Keep pushing the engines.

Button text key: `STH_investigations.12.b`

### Effects

- Trigger event [STH_investigations.15](https://www.stnewhorizons.org/ai/events/STH_investigations.15.md) after 2 days

### Triggers events

- [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_investigations.15.md) (`STH_investigations.15`)

## Triggered By (1)

Events that fire this event:

- [`STH_investigations.9`](https://www.stnewhorizons.org/ai/events/STH_investigations.9.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_investigations.14.md) (`STH_investigations.14`) - from option 1
- [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_investigations.15.md) (`STH_investigations.15`) - from option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_investigations.9`](https://www.stnewhorizons.org/ai/events/STH_investigations.9.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_investigations.9`](https://www.stnewhorizons.org/ai/events/STH_investigations.9.md)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.10.md) (`STH_investigations.10`)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.11.md) (`STH_investigations.11`)
- depth 1: [Ship being pulled into Black Hole](https://www.stnewhorizons.org/ai/events/STH_investigations.12.md) (`STH_investigations.12`) <- **this event**
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.13.md) (`STH_investigations.13`)
- depth 2: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_investigations.14.md) (`STH_investigations.14`)
- depth 2: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_investigations.15.md) (`STH_investigations.15`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
