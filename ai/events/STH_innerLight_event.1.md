# Inner Light

- **Type:** Event
- **ID:** `STH_innerLight_event.1`
- **Listed in:** [Events > STH_innerLight_event](https://www.stnewhorizons.org/ai/events/groups/sth-innerlight-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_innerLight_event` (faction: generic, category: anomaly, 17 events)
- **Title:** Inner Light (text key `STH_innerLight_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_innerLight1` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_anomaly_innerLight.txt`

## Description

The alien probe above \[From.GetName\] appears to activate as the ship's sensors sweep over it. A surge in nucleonic particles is detected moments before a nucleonic beam penetrates the \[Root.Fleet.GetName\]'s hull.

The beam is aimed directly at \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\], and after a moment of dizziness \[Root.Leader.GetSheHe\] falls to the floor unconscious.

The Executive Officer orders red alert as a medical team rushes to the bridge.

The Chief medical officer quickly realises that the \[Root.Owner.GetCaptainTitle\] is in fact in a deep REM sleep cycle, only accelerated many orders of magnitude faster than normal.

## Options (3)

1. Shields up.
2. Fire \[Root.Owner.GetMainEnergyWeapon\]s.
3. Reverse thrusters.

## Option 1 of 3: Shields up.

Button text key: `STH_innerLight_event.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.2](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.2.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.2.md) (`STH_innerLight_event.2`)

## Option 2 of 3: Fire \[Root.Owner.GetMainEnergyWeapon\]s.

Button text key: `STH_innerLight_event.1.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.3](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`)

## Option 3 of 3: Reverse thrusters.

Button text key: `STH_innerLight_event.1.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_innerLight_event.4](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) after 3 days
    - **30:**
      - Trigger event [STH_innerLight_event.10](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.10.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) (`STH_innerLight_event.4`)
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.10.md) (`STH_innerLight_event.10`)

## Triggers (4)

Events this event fires:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.2.md) (`STH_innerLight_event.2`) - from option 1
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`) - from option 2
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) (`STH_innerLight_event.4`) - from option 3
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.10.md) (`STH_innerLight_event.10`) - from option 3

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`) <- **this event**
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.10.md) (`STH_innerLight_event.10`)
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.2.md) (`STH_innerLight_event.2`)
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.3.md) (`STH_innerLight_event.3`)
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.4.md) (`STH_innerLight_event.4`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.11.md) (`STH_innerLight_event.11`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) (`STH_innerLight_event.7`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.5.md) (`STH_innerLight_event.5`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.21.md) (`STH_innerLight_event.21`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.22.md) (`STH_innerLight_event.22`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.23.md) (`STH_innerLight_event.23`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.24.md) (`STH_innerLight_event.24`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.25.md) (`STH_innerLight_event.25`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.26.md) (`STH_innerLight_event.26`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.27.md) (`STH_innerLight_event.27`)
- depth 3: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.8.md) (`STH_innerLight_event.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
