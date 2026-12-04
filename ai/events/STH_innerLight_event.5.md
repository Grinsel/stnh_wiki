# Inner Light

- **Type:** Event
- **ID:** `STH_innerLight_event.5`
- **Listed in:** [Events > STH_innerLight_event](https://www.stnewhorizons.org/ai/events/groups/sth-innerlight-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.5](https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_innerLight_event` (faction: generic, category: anomaly, 17 events)
- **Title:** Inner Light (text key `STH_innerLight_event.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_innerLight1` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_anomaly_innerLight.txt`

## Description

Raising the ship's shields appears to have cut off the beam.

For a moment the \[Root.Owner.GetCaptainTitle\] seems fine, until \[Root.Leader.GetSheHe\] bursts into a violent fit of screams and spasms. The Medical Officer strongly advises the shields are lowered before \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] suffers permanent injury or death.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"innerLightRaisedShields"*

## Options (3)

1. Lower shields.
2. Fire \[Root.Owner.GetMainEnergyWeapon\]s.
3. Reverse thrusters.

## Option 1 of 3: Lower shields.

Button text key: `STH_innerLight_event.5.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.7](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) (`STH_innerLight_event.7`)

## Option 2 of 3: Fire \[Root.Owner.GetMainEnergyWeapon\]s.

Button text key: `STH_innerLight_event.5.b`

### Shows if

The option is only shown if:

- **Not:** Ship flag *"innerLightFiredProbe"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.3](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`)

## Option 3 of 3: Reverse thrusters.

Button text key: `STH_innerLight_event.5.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.4](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) (`STH_innerLight_event.4`)

## Triggered By (4)

Events that fire this event:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.2.md) (`STH_innerLight_event.2`) - via option 1 "Tactical is correct - raise shields."
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) (`STH_innerLight_event.4`) - via option 1 "Raise shields."
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) (`STH_innerLight_event.7`) - via option 3 "Raise shields."
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.27.md) (`STH_innerLight_event.27`) - via option 1 "Raise shields."

## Triggers (3)

Events this event fires:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`) - from option 2
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) (`STH_innerLight_event.4`) - from option 3
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) (`STH_innerLight_event.7`) - from option 1

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`)
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.2.md) (`STH_innerLight_event.2`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) (`STH_innerLight_event.5`) <- **this event**

## Flags set by this event

`innerLightRaisedShields`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
