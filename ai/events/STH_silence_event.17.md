# Where Silence Has Lease

- **Type:** Event
- **ID:** `STH_silence_event.17`
- **Listed in:** [Events > STH_silence_event](https://www.stnewhorizons.org/ai/events/groups/sth-silence-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.17](https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.17)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_silence_event` (faction: generic, category: anomaly, 25 events)
- **Title:** Where Silence Has Lease (text key `STH_silence_event.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_silenceHasLease2` ([image](https://www.stnewhorizons.org/pictures/silenceHasLease2.webp))
- **Source file:** `STH_anomaly_silence.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] assembles the senior officers of the \[Root.Fleet.GetName\] as they discuss plans to stop Nagilum from killing all aboard the ship.

Direct resistance is discussed and decided to be futile, as the entity has demonstrated a high capacity to manipulate the local environment.

Several plans are discussed, one officer suggests trying to reason with Nagilum and bargain for only a few to die for its experiments.

Another indicates that they could create a holodeck representation of various kinds of death, so that the entity could experiment on that instead.

A final plan, suggested by \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] is proposed to set a self destruction timer for the ship so that the entity will not be able to observe the individual deaths of the crew, being persuaded release the ship as its curiosity is left unfulfilled.

**Condition** (this text is used if):

- **The owner:**
  - Has researched **Holodeck**

## Description variant 2 of 2

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] assembles the senior officers of the \[Root.Fleet.GetName\] as they discuss plans to stop Nagilum from killing all aboard the ship.

Direct resistance is discussed and decided to be futile, as the entity has demonstrated a high capacity to manipulate the local environment.

Several plans are discussed, one officer suggests trying to reason with Nagilum and bargain for only a few to die for its experiments.

A final plan, suggested by \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] is proposed to set a self destruction timer for the ship so that the entity will not be able to observe the individual deaths of the crew, being persuaded release the ship as its curiosity is left unfulfilled.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Has researched **Holodeck**

## Options (3)

1. Try to bargain for less killings.
2. Have the crew come up with a holodeck representation of death.
3. Set the \[Root.Fleet.GetName\] to self destruct.

## Option 1 of 3: Try to bargain for less killings.

Button text key: `STH_silence_event.17.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_silence_event.18](https://www.stnewhorizons.org/ai/events/STH_silence_event.18.md)
    - **50:**
      - Trigger event [STH_silence_event.19](https://www.stnewhorizons.org/ai/events/STH_silence_event.19.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.18.md) (`STH_silence_event.18`)
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.19.md) (`STH_silence_event.19`)

## Option 2 of 3: Have the crew come up with a holodeck representation of death.

Button text key: `STH_silence_event.17.b`

### Requires

The option can only be picked if:

- **The owner:**
  - Has researched **Holodeck**

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_silence_event.20](https://www.stnewhorizons.org/ai/events/STH_silence_event.20.md)
    - **50:**
      - Trigger event [STH_silence_event.24](https://www.stnewhorizons.org/ai/events/STH_silence_event.24.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.20.md) (`STH_silence_event.20`)
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.24.md) (`STH_silence_event.24`)

## Option 3 of 3: Set the \[Root.Fleet.GetName\] to self destruct.

Button text key: `STH_silence_event.17.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.21](https://www.stnewhorizons.org/ai/events/STH_silence_event.21.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.21.md) (`STH_silence_event.21`)

## Triggered By (1)

Events that fire this event:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.14.md) (`STH_silence_event.14`) - via option 3 "Call for an immediate meeting in the conference room."

## Triggers (5)

Events this event fires:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.18.md) (`STH_silence_event.18`) - from option 1
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.19.md) (`STH_silence_event.19`) - from option 1
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.20.md) (`STH_silence_event.20`) - from option 2
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.21.md) (`STH_silence_event.21`) - from option 3
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.24.md) (`STH_silence_event.24`) - from option 2

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`)
- depth 1: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.2.md) (`STH_silence_event.2`)
- depth 2: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.4.md) (`STH_silence_event.4`)
- depth 3: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.7.md) (`STH_silence_event.7`)
- depth 4: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.10.md) (`STH_silence_event.10`)
- depth 5: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.11.md) (`STH_silence_event.11`)
- depth 6: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.13.md) (`STH_silence_event.13`)
- depth 7: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.14.md) (`STH_silence_event.14`)
- depth 8: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.17.md) (`STH_silence_event.17`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
