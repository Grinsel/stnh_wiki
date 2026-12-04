# Where Silence Has Lease

- **Type:** Event
- **ID:** `STH_silence_event.15`
- **Listed in:** [Events > STH_silence_event](https://www.stnewhorizons.org/ai/events/groups/sth-silence-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.15](https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.15)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_silence_event` (faction: generic, category: anomaly, 25 events)
- **Title:** Where Silence Has Lease (text key `STH_silence_event.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_tholian_destroyed` ([image](https://www.stnewhorizons.org/pictures/tholian_destroyed.webp))
- **Source file:** `STH_anomaly_silence.txt`

## Description

The \[Root.Fleet.GetName\]'s \[Root.Owner.GetMainEnergyWeapon\] weapons have no effect on the entity and shields seem ineffective at preventing the random killings among the crew. Deaths are being reported to the bridge across all decks.

Amused by the show of force, the Nagilum kills \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] to observe the reaction of the bridge crew.

The killings continue, nothing the crew attempt has any effect.

The last bridge crew member looks around at their dead colleagues one last time, before they too are slowly killed by having the blood in their body steadily rise in temperature.

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_silence_event.15.a`

### Effects

- ***Behind the scenes:***
  - Destroy Ship: This

## Triggered By (1)

Events that fire this event:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.14.md) (`STH_silence_event.14`) - via option 1 "Unacceptable, raise shields and fire at the entity."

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
- depth 8: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.15.md) (`STH_silence_event.15`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
