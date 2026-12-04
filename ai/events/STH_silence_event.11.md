# Where Silence Has Lease

- **Type:** Event
- **ID:** `STH_silence_event.11`
- **Listed in:** [Events > STH_silence_event](https://www.stnewhorizons.org/ai/events/groups/sth-silence-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.11](https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_silence_event` (faction: generic, category: anomaly, 25 events)
- **Title:** Where Silence Has Lease (text key `STH_silence_event.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_blackHole` ([image](https://www.stnewhorizons.org/pictures/blackHole.webp))
- **Source file:** `STH_anomaly_silence.txt`

## Description

With the enemy ship reduced to a pile of debris, sensors detect a cluster of stars off the port bow. The \[Root.Fleet.GetName\] is able to detect the rest of the universe through this small patch.

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] orders a course plotted for the exit and engages warp drive.

Just as the \[Root.Fleet.GetName\] is nearing the exit, the stars fade away to be replaced with nothingness once again.

The debris from the destroyed vessel has been lost from the sensors and the \[Root.Fleet.GetName\] is now completely alone.

A few minutes later, a new exit appears to the starboard bow!

## Options (2)

1. Set a course for the new exit.
2. This is pointless, all stop.

## Option 1 of 2: Set a course for the new exit.

Button text key: `STH_silence_event.11.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.12](https://www.stnewhorizons.org/ai/events/STH_silence_event.12.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.12.md) (`STH_silence_event.12`)

## Option 2 of 2: This is pointless, all stop.

Button text key: `STH_silence_event.11.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.13](https://www.stnewhorizons.org/ai/events/STH_silence_event.13.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.13.md) (`STH_silence_event.13`)

## Triggered By (2)

Events that fire this event:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.9.md) (`STH_silence_event.9`) - via option 1 "Perhaps it was already damaged by something?", option 2 "Something is not right..."
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.10.md) (`STH_silence_event.10`) - via option 1 "Perhaps it was already damaged by something?", option 2 "Something is not right..."

## Triggers (2)

Events this event fires:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.12.md) (`STH_silence_event.12`) - from option 1
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.13.md) (`STH_silence_event.13`) - from option 2

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`)
- depth 1: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.2.md) (`STH_silence_event.2`)
- depth 2: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.4.md) (`STH_silence_event.4`)
- depth 3: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.7.md) (`STH_silence_event.7`)
- depth 4: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.10.md) (`STH_silence_event.10`)
- depth 5: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.11.md) (`STH_silence_event.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
