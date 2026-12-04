# Transwarp Anomaly

- **Type:** Event
- **ID:** `STH_borg_crisis.1`
- **Listed in:** [Events > STH_borg_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-borg-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.1](https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_crisis` (faction: borg, category: crisis, 14 events)
- **Title:** Transwarp Anomaly (text key `STH_borg_crisis.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_transwarpCorridor` ([image](https://www.stnewhorizons.org/pictures/transwarpCorridor.webp))
- **Source file:** `STH_borg_crisis.txt`

## Description

Throughout the Alpha and Beta quadrants, strange readings have appeared that appeared to be linked to the theoretical branch of transwarp technology. The \[Root.GetName\] has only limited data about this method of transport, which is theorised to allow faster than warp travel throughout the universe.

Whilst ships have been reported missing near to these transwarp anomalies, by the time any \[Root.GetSpeciesName\] vessel gets close to the distress call the area has already stabilised. What should we do?

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 150
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 63
- Sth Alphabeta Maps: **yes**
- Is a normal country
- **None of these:**
  - Country flag *"borgtranswarp_discovered"* is set
  - Are Crisis Allowed: **yes**
- Fleet power: more than 20000

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"borgtranswarp_discovered"*

## Options (2)

1. Ignore these shadows.
2. Investigate these anomalies.

## Option 1 of 2: Ignore these shadows.

Button text key: `STH_borg_crisis.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_borg_crisis.7](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) after 180 days (random delay up to 180 days)
- Set global flag *"borg_crisis_started"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 20`

### Triggers events

- [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`)

### Flags set

`borg_crisis_started`

## Option 2 of 2: Investigate these anomalies.

Button text key: `STH_borg_crisis.1.b`

### Effects

- Set global flag *"borg_crisis_started"*
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Is a normal country
      - Has communications with The root scope
      - **Not:** Is Country: Root
    - Trigger event [STH_borg_crisis.2](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.2.md) after 28 days (random delay up to 7 days)
- Trigger event [STH_borg_crisis.3](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) after 360 days (random delay up to 180 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.2.md) (`STH_borg_crisis.2`)
- [Transwarp Corridor Discovered](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) (`STH_borg_crisis.3`)

### Flags set

`borg_crisis_started`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (3)

Events this event fires:

- [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.2.md) (`STH_borg_crisis.2`) - from option 2
- [Transwarp Corridor Discovered](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) (`STH_borg_crisis.3`) - from option 2
- [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`) - from option 1

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`) <- **this event**
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.2.md) (`STH_borg_crisis.2`)
- depth 1: [Transwarp Corridor Discovered](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) (`STH_borg_crisis.3`)
- depth 1: [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`)
- depth 2: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.4.md) (`STH_borg_crisis.4`)
- depth 2: [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`)
- depth 3: [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.6.md) (`STH_borg_crisis.6`)
- depth 3: [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.8.md) (`STH_borg_crisis.8`)

## Flags set by this event

`borg_crisis_started`, `borgtranswarp_discovered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
