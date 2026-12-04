# Mirror, Mirror

- **Type:** Event
- **ID:** `STH_mirrorMirror_event.4`
- **Listed in:** [Events > STH_mirrorMirror_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirrormirror-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.4](https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_mirrorMirror_event` (faction: mirror, category: anomaly, 18 events)
- **Title:** Mirror, Mirror (text key `STH_mirrorMirror_event.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_mirrorMirror4` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror4.webp))
- **Source file:** `STH_anomaly_mirrorMirror.txt`

## Description

Captain \[Root.GetLeaderName\] orders the Tactical Officer of the \[Root.GetFleetName\] to open fire on a set of coordinates on the surface of \[From.GetName\]. When the officer questions why the Captain has ordered this attack, \[Root.GetLeaderName\] draws a phaser and executes the officer for disobeying orders.

Now the Executive Officer has no choice but to order the security to arrest, detain and force the Captain and the away team to submit to a medical examination to determine what's happened to them and what has caused them to become so barbaric and violent.

## Options (1)

1. Order the medical examination.

## Option 1 of 1: Order the medical examination.

Button text key: `STH_mirrorMirror_event.4.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_mirrorMirror_event.2](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) after 2 days

### Triggers events

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) (`STH_mirrorMirror_event.2`)

## Triggered By (1)

Events that fire this event:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1.md) (`STH_mirrorMirror_event.1`) - via option 2 "Ignore behaviour and assume nothing is wrong."

## Triggers (1)

Events this event fires:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.2.md) (`STH_mirrorMirror_event.2`) - from option 1

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md)
- depth 1: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1.md) (`STH_mirrorMirror_event.1`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.4.md) (`STH_mirrorMirror_event.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
