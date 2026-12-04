# Inner Light

- **Type:** Event
- **ID:** `STH_innerLight_event.27`
- **Listed in:** [Events > STH_innerLight_event](https://www.stnewhorizons.org/ai/events/groups/sth-innerlight-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.27](https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.27)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_innerLight_event` (faction: generic, category: anomaly, 17 events)
- **Title:** Inner Light (text key `STH_innerLight_event.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_innerLight1` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_anomaly_innerLight.txt`

## Description

The \[Root.GetFleetName\] locks weapons on the probe and fires, however weapons appear to have no effect. The probe's hull is obviously comprised of a material beyond anything the \[Root.Owner.GetName\] has encountered before.

The Executive Officer is left with only two choices.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove ship flag *"innerLightFiredProbe"*
- Remove ship flag *"innerLightRaisedShields"*

## Options (2)

1. Raise shields.
2. Reverse thrusters.

## Option 1 of 2: Raise shields.

Button text key: `STH_innerLight_event.27.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.5](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) (`STH_innerLight_event.5`)

## Option 2 of 2: Reverse thrusters.

Button text key: `STH_innerLight_event.27.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.4](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) (`STH_innerLight_event.4`)

## Triggered By (1)

Events that fire this event:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`) - via option 1 "Full power to weapons.", option 2 "Fire to disable."

## Triggers (2)

Events this event fires:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) (`STH_innerLight_event.4`) - from option 2
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) (`STH_innerLight_event.5`) - from option 1

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`)
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.27.md) (`STH_innerLight_event.27`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
