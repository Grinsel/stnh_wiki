# Where Silence Has Lease

- **Type:** Event
- **ID:** `STH_silence_event.21`
- **Listed in:** [Events > STH_silence_event](https://www.stnewhorizons.org/ai/events/groups/sth-silence-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.21](https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.21)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_silence_event` (faction: generic, category: anomaly, 25 events)
- **Title:** Where Silence Has Lease (text key `STH_silence_event.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_silenceHasLease2` ([image](https://www.stnewhorizons.org/pictures/silenceHasLease2.webp))
- **Source file:** `STH_anomaly_silence.txt`

## Description

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] sets a self destruct sequence to 20 minutes during the meeting.

19 minutes pass. As the countdown timer reaches the last 30 seconds the nothingness surrounding the \[Root.Fleet.GetName\] appears to recede.

Still, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] waits and as the countdown timer reaches 10 seconds...

## Options (2)

1. Cancel self destruct sequence.
2. It must be a trick.

## Option 1 of 2: Cancel self destruct sequence.

Button text key: `STH_silence_event.21.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.22](https://www.stnewhorizons.org/ai/events/STH_silence_event.22.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.22.md) (`STH_silence_event.22`)

## Option 2 of 2: It must be a trick.

Button text key: `STH_silence_event.21.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.23](https://www.stnewhorizons.org/ai/events/STH_silence_event.23.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.23.md) (`STH_silence_event.23`)

## Triggered By (1)

Events that fire this event:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.17.md) (`STH_silence_event.17`) - via option 3 "Set the \[Root.Fleet.GetName\] to self destruct."

## Triggers (2)

Events this event fires:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.22.md) (`STH_silence_event.22`) - from option 1
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.23.md) (`STH_silence_event.23`) - from option 2

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`)
- depth 1: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.2.md) (`STH_silence_event.2`)
- depth 2: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.4.md) (`STH_silence_event.4`)
- depth 3: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.7.md) (`STH_silence_event.7`)
- depth 4: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.10.md) (`STH_silence_event.10`)
- depth 5: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.11.md) (`STH_silence_event.11`)
- depth 6: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.13.md) (`STH_silence_event.13`)
- depth 7: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.14.md) (`STH_silence_event.14`)
- depth 8: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.17.md) (`STH_silence_event.17`)
- depth 9: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.21.md) (`STH_silence_event.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
