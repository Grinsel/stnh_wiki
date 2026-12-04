# Powergrid Failures on \[From.GetName\]

- **Type:** Event
- **ID:** `STH_minor_anomaly.210`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.210](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.210)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Powergrid Failures on \[From.GetName\] (text key `STH_minor_anomaly.210.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_metropolis` ([image](https://www.stnewhorizons.org/pictures/metropolis.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Only when a graviton burst was detected around one of the power nodes affected by the periodic power drains on \[Root.GetFleetName\] did it become apparent what was going on; something was siphoning the energy from the power grid and converting it into gravitons.

With the connection between the two phenomena has been determined, \[Root.GetFleetName\]'s sensors were able to isolate the cause of the power drain; a large fragment of what appears to be promethean quartz.

## Description variant 2 of 3

Only when a graviton burst was detected around one of the power nodes affected by the periodic power drains on \[Root.GetFleetName\] did it become apparent what was going on; something was siphoning the energy from the power grid and converting it into gravitons.

With the connection between the two phenomena has been determined, \[Root.GetFleetName\]'s sensors were able to isolate the cause of the power drain; a large fragment of what appears to be promethean quartz housed in the Museum of Xenogeology.

The promethean quartz itself was excavated by a \[Root.Owner.GetName\] survey team several years ago, accumulating gravitons within its crystalline structure ever since its emplacement in the museum.

## Description variant 3 of 3

Only when a graviton burst was detected around one of the power nodes affected by the periodic power drains on \[Root.GetName\] did it become apparent what was going on; something was siphoning the energy from the power grid and converting it into gravitons.

With the connection between the two phenomena has been determined, \[Root.GetFleetName\]'s sensors were able to isolate the cause of the power drain; a large fragment of what appears to be promethean quartz housed in the Centre for Xenogeological Studies.

The promethean quartz itself was excavated by a \[Root.Owner.GetName\] survey team several years ago, accumulating gravitons within its crystalline structure ever since its storage in the research facility.

## Options (3)

1. Return the crystal to its origin.
2. Beam the crystal into deep space.
3. Destroy it.

## Option 1 of 3: Return the crystal to its origin.

Button text key: `STH_minor_anomaly.210.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_minor_anomaly.211](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.211.md) after 5 days
  - **FROM:**
    - Remove modifier **"Intermittent Power Absorption"**

### Triggers events

- [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.211.md) (`STH_minor_anomaly.211`)

## Option 2 of 3: Beam the crystal into deep space.

Button text key: `STH_minor_anomaly.210.b`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Transporters: **yes**

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_minor_anomaly.212](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.212.md) after 5 days
  - **FROM:**
    - Remove modifier **"Intermittent Power Absorption"**

### Triggers events

- [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.212.md) (`STH_minor_anomaly.212`)

## Option 3 of 3: Destroy it.

Button text key: `STH_minor_anomaly.210.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_minor_anomaly.213](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.213.md) after 5 days
  - **FROM:**
    - Remove modifier **"Intermittent Power Absorption"**

### Triggers events

- [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.213.md) (`STH_minor_anomaly.213`)

## Triggers (3)

Events this event fires:

- [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.211.md) (`STH_minor_anomaly.211`) - from option 1
- [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.212.md) (`STH_minor_anomaly.212`) - from option 2
- [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.213.md) (`STH_minor_anomaly.213`) - from option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Powergrid Failures on \[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.210.md) (`STH_minor_anomaly.210`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Powergrid Failures on \[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.210.md) (`STH_minor_anomaly.210`) <- **this event**
- depth 1: [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.211.md) (`STH_minor_anomaly.211`)
- depth 1: [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.212.md) (`STH_minor_anomaly.212`)
- depth 1: [Graviton Crystal](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.213.md) (`STH_minor_anomaly.213`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
