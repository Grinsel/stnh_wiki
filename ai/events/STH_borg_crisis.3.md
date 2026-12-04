# Transwarp Corridor Discovered

- **Type:** Event
- **ID:** `STH_borg_crisis.3`
- **Listed in:** [Events > STH_borg_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-borg-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.3](https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_crisis` (faction: borg, category: crisis, 14 events)
- **Title:** Transwarp Corridor Discovered (text key `STH_borg_crisis.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_transwarpCorridor` ([image](https://www.stnewhorizons.org/pictures/transwarpCorridor.webp))
- **Source file:** `STH_borg_crisis.txt`

## Description

A potential opening into a Transwarp Corridor has been discovered, however the resource requirements to open the subspace corridor are substantial. Exploration will require a large investment from the \[Root.GetName\] energy reserves.

## Options (3)

1. Proceed.
2. Review in 2 years.
3. Terminate the research.

## Option 1 of 3: Proceed.

Button text key: `STH_borg_crisis.3.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 1000

### Effects

- **For every country:**
  - **Where:**
    - Is a normal country
    - Has communications with The root scope
    - **Not:** Is Country: Root
  - Trigger event [STH_borg_crisis.4](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.4.md) after 28 days (random delay up to 7 days)
- Trigger event [STH_borg_crisis.5](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) after 360 days (random delay up to 180 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.4.md) (`STH_borg_crisis.4`)
- [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`)

## Option 2 of 3: Review in 2 years.

Button text key: `STH_borg_crisis.3.b`

### Effects

- ***Behind the scenes:***
  - Set country flag *"delayed_borg_investigation"*
  - Trigger event [STH_borg_crisis.3](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) after 720 days (random delay up to 28 days)

### Triggers events

- [Transwarp Corridor Discovered](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) (`STH_borg_crisis.3`)

### Flags set

`delayed_borg_investigation`

## Option 3 of 3: Terminate the research.

Button text key: `STH_borg_crisis.3.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_borg_crisis.7](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) after 180 days (random delay up to 180 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`)

## Triggered By (2)

Events that fire this event:

- [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`) - via option 2 "Investigate these anomalies."
- [Transwarp Corridor Discovered](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) (`STH_borg_crisis.3`) - via option 2 "Review in 2 years."

## Triggers (4)

Events this event fires:

- [Transwarp Corridor Discovered](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) (`STH_borg_crisis.3`) - from option 2
- [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.4.md) (`STH_borg_crisis.4`) - from option 1
- [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`) - from option 1
- [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`) - from option 3

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`)
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.2.md) (`STH_borg_crisis.2`)
- depth 1: [Transwarp Corridor Discovered](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) (`STH_borg_crisis.3`) <- **this event**
- depth 1: [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`)
- depth 2: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.4.md) (`STH_borg_crisis.4`)
- depth 2: [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`)
- depth 3: [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.6.md) (`STH_borg_crisis.6`)
- depth 3: [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.8.md) (`STH_borg_crisis.8`)

## Flags set by this event

`delayed_borg_investigation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
