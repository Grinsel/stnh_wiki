# Mirror, Mirror

- **Type:** Event
- **ID:** `STH_mirrorMirror_event.12`
- **Listed in:** [Events > STH_mirrorMirror_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirrormirror-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.12](https://www.stnewhorizons.org/events.html?namespace=STH_mirrorMirror_event&selectedEvent=STH_mirrorMirror_event.12)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_mirrorMirror_event` (faction: mirror, category: anomaly, 18 events)
- **Title:** Mirror, Mirror (text key `STH_mirrorMirror_event.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_mirrorMirror4` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror4.webp))
- **Source file:** `STH_anomaly_mirrorMirror.txt`

## Description

A senior engineer has attempted to assassinate Captain \[Root.GetLeaderName\], as their recent actions promoting peace is seen as a sign of weakness by the crew. However, the Captain and the away team are able to thwart the assassination attempt and neutralise the would-be assassin without killing them.

Against protocol, the Captain spares the mutineers life. The Executive Officer now has sufficient grounds to warrant removing the Captain from command, as these are not the normal actions of a starship commander.

## Options (1)

1. Follow the Captain and the away team.

## Option 1 of 1: Follow the Captain and the away team.

Button text key: `STH_mirrorMirror_event.12.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_mirrorMirror_event.11](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.11.md) after 2 days

### Triggers events

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.11.md) (`STH_mirrorMirror_event.11`)

## Triggered By (1)

Events that fire this event:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.10.md) (`STH_mirrorMirror_event.10`) - via option 2 "Ignore behaviour and assume nothing is wrong."

## Triggers (1)

Events this event fires:

- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.11.md) (`STH_mirrorMirror_event.11`) - from option 1

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md)
- depth 1: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.10.md) (`STH_mirrorMirror_event.10`)
- depth 2: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.12.md) (`STH_mirrorMirror_event.12`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
