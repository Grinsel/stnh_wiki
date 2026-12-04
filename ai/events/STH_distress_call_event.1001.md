# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.1001`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1001](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1001)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

The subspace tractor has penetrated the singularity's event horizon, but not before the emitter power relays overload with the strain of the operation.

The \[Root.GetFleetName\] is heavily damaged by the resulting explosions and begins to fall toward the singularity.

## Options (2)

1. Full reverse.
2. Switch to backup relays and maintain the tractor.

## Option 1 of 2: Full reverse.

Button text key: `STH_distress_call_event.1001.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_distress_call_event.1002](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1002.md) after 7 days

### Triggers events

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1002.md) (`STH_distress_call_event.1002`)

## Option 2 of 2: Switch to backup relays and maintain the tractor.

Button text key: `STH_distress_call_event.1001.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_distress_call_event.1010](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1010.md) after 2 days
    - **20:**
      - Trigger event [STH_distress_call_event.1011](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1011.md) after 2 days

### Triggers events

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1010.md) (`STH_distress_call_event.1010`)
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1011.md) (`STH_distress_call_event.1011`)

## Triggered By (1)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`) - via option 1 "Prepare the subspace tractor beam."

## Triggers (3)

Events this event fires:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1002.md) (`STH_distress_call_event.1002`) - from option 1
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1010.md) (`STH_distress_call_event.1010`) - from option 2
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1011.md) (`STH_distress_call_event.1011`) - from option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1001.md) (`STH_distress_call_event.1001`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
