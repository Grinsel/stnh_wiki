# Inner Light

- **Type:** Event
- **ID:** `STH_innerLight_event.4`
- **Listed in:** [Events > STH_innerLight_event](https://www.stnewhorizons.org/ai/events/groups/sth-innerlight-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.4](https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_innerLight_event` (faction: generic, category: anomaly, 17 events)
- **Title:** Inner Light (text key `STH_innerLight_event.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_innerLight1` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_anomaly_innerLight.txt`

## Description

The \[Root.GetFleetName\] backs away from the probe, but even at full impulse it manages to keep a steady relative position while continuing to fire the nucleonic beam at \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\].

## Options (3)

1. Raise shields.
2. Hold position.
3. Fire \[Root.Owner.GetMainEnergyWeapon\]s.

## Option 1 of 3: Raise shields.

Button text key: `STH_innerLight_event.4.a`

### Shows if

The option is only shown if:

- **Not:** Ship flag *"innerLightRaisedShields"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.5](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) (`STH_innerLight_event.5`)

## Option 2 of 3: Hold position.

Button text key: `STH_innerLight_event.4.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.7](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) (`STH_innerLight_event.7`)

## Option 3 of 3: Fire \[Root.Owner.GetMainEnergyWeapon\]s.

Button text key: `STH_innerLight_event.4.c`

### Shows if

The option is only shown if:

- **Not:** Ship flag *"innerLightFiredProbe"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.3](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`)

## Triggered By (4)

Events that fire this event:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`) - via option 3 "Reverse thrusters."
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.2.md) (`STH_innerLight_event.2`) - via option 2 "Reverse thrusters."
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) (`STH_innerLight_event.5`) - via option 3 "Reverse thrusters."
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.27.md) (`STH_innerLight_event.27`) - via option 2 "Reverse thrusters."

## Triggers (3)

Events this event fires:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`) - from option 3
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) (`STH_innerLight_event.5`) - from option 1
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) (`STH_innerLight_event.7`) - from option 2

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`)
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) (`STH_innerLight_event.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
