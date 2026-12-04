# Where Silence Has Lease

- **Type:** Event
- **ID:** `STH_silence_event.14`
- **Listed in:** [Events > STH_silence_event](https://www.stnewhorizons.org/ai/events/groups/sth-silence-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.14](https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.14)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_silence_event` (faction: generic, category: anomaly, 25 events)
- **Title:** Where Silence Has Lease (text key `STH_silence_event.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_silenceHasLease1` ([image](https://www.stnewhorizons.org/pictures/silenceHasLease1.webp))
- **Source file:** `STH_anomaly_silence.txt`

## Description

Out of the blackness, a disjointed face appears ahead of the \[Root.Fleet.GetName\]. Identifying itself as 'Nagilum' it describes itself as a curious entity, wondering how the \[Root.Owner.GetSpeciesName\] species can suffer mortality and yet continue to thrive.

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] tells Nagilum that mortality is the driving force of \[Root.Owner.GetSpeciesName\] culture.

'You exist, then you cease to exist. Your minds call it... death.'

A bridge officer starts to shake violently. He grabs his face in a vain effort to control himself, but falls from his station screaming. He collapses on the floor into the fetal position, with his eyes still open.

The entity, fascinated by the death tells the crew that it will be experimenting on them with different forms of killing until it understands it fully.

## Options (3)

1. Unacceptable, raise shields and fire at the entity.
2. We have to continue not responding. Nobody react!
3. Call for an immediate meeting in the conference room.

## Option 1 of 3: Unacceptable, raise shields and fire at the entity.

Button text key: `STH_silence_event.14.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.15](https://www.stnewhorizons.org/ai/events/STH_silence_event.15.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.15.md) (`STH_silence_event.15`)

## Option 2 of 3: We have to continue not responding. Nobody react!

Button text key: `STH_silence_event.14.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.16](https://www.stnewhorizons.org/ai/events/STH_silence_event.16.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.16.md) (`STH_silence_event.16`)

## Option 3 of 3: Call for an immediate meeting in the conference room.

Button text key: `STH_silence_event.14.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.17](https://www.stnewhorizons.org/ai/events/STH_silence_event.17.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.17.md) (`STH_silence_event.17`)

## Triggered By (1)

Events that fire this event:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.13.md) (`STH_silence_event.13`) - via option 1 "Hail the void.", option 2 "Stop responding to stimuli. We are not a plaything."

## Triggers (3)

Events this event fires:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.15.md) (`STH_silence_event.15`) - from option 1
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.16.md) (`STH_silence_event.16`) - from option 2
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.17.md) (`STH_silence_event.17`) - from option 3

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`)
- depth 1: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.2.md) (`STH_silence_event.2`)
- depth 2: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.4.md) (`STH_silence_event.4`)
- depth 3: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.7.md) (`STH_silence_event.7`)
- depth 4: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.10.md) (`STH_silence_event.10`)
- depth 5: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.11.md) (`STH_silence_event.11`)
- depth 6: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.13.md) (`STH_silence_event.13`)
- depth 7: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.14.md) (`STH_silence_event.14`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
