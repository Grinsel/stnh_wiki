# Inner Light

- **Type:** Event
- **ID:** `STH_innerLight_event.11`
- **Listed in:** [Events > STH_innerLight_event](https://www.stnewhorizons.org/ai/events/groups/sth-innerlight-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.11](https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_innerLight_event` (faction: generic, category: anomaly, 17 events)
- **Title:** Inner Light (text key `STH_innerLight_event.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_innerLight1` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_anomaly_innerLight.txt`

## Description

The \[Root.GetFleetName\] continues to move away from the probe as its output surges.

Eventually as the distance closes to several million kilometres, the beam abruptly cuts off. An explosion engulfs the probe, which has overloaded its emitter array attempting to maintain the beam.

The \[Root.Owner.GetCaptainTitle\] remains in \[Root.Leader.GetHerHis\] sleeping state for a minute, before suddenly screaming and spasming violently on the floor.

The medical team sedate \[Root.Leader.GetHerHim\] and at last \[Root.Leader.GetSheHe\] is calmed.

As several hours pass, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] awakes in the medical bay, apparently unharmed.

The destruction of the probe has confounded any chance of understanding who built it and why.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove ship flag *"innerLightFiredProbe"*
- Remove ship flag *"innerLightRaisedShields"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_innerLight_event.11.a`

## Triggered By (1)

Events that fire this event:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.10.md) (`STH_innerLight_event.10`) - via option 1 "Keep going."

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`)
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.10.md) (`STH_innerLight_event.10`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.11.md) (`STH_innerLight_event.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
