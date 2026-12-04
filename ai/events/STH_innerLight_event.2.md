# Inner Light

- **Type:** Event
- **ID:** `STH_innerLight_event.2`
- **Listed in:** [Events > STH_innerLight_event](https://www.stnewhorizons.org/ai/events/groups/sth-innerlight-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.2](https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_innerLight_event` (faction: generic, category: anomaly, 17 events)
- **Title:** Inner Light (text key `STH_innerLight_event.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_innerLight1` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_anomaly_innerLight.txt`

## Description

The Chief Medical Officer argues that cutting off the beam may endanger \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\], and cautions that a more gradual reduction in intensity could provide better data to revive \[Root.Leader.GetHerHim\].

The Tactical Officer counters that the \[Root.GetFleetName\] is under attack, and that other officers could be incapacitated at any moment if the beam is allowed to continue.

## Options (2)

1. Tactical is correct - raise shields.
2. Reverse thrusters.

## Option 1 of 2: Tactical is correct - raise shields.

Button text key: `STH_innerLight_event.2.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.5](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) (`STH_innerLight_event.5`)

## Option 2 of 2: Reverse thrusters.

Button text key: `STH_innerLight_event.2.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.4](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) (`STH_innerLight_event.4`)

## Triggered By (1)

Events that fire this event:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`) - via option 1 "Shields up."

## Triggers (2)

Events this event fires:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) (`STH_innerLight_event.4`) - from option 2
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) (`STH_innerLight_event.5`) - from option 1

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`)
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.2.md) (`STH_innerLight_event.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
