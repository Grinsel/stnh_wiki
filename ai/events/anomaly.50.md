# Weapons Target Range

- **Type:** Event
- **ID:** `anomaly.50`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.50](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.50)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Weapons Target Range (text key `anomaly.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Asteroid \[From.GetName\] is pockmarked with craters from weapon blasts, and appears to have been used as a target range by someone roughly two millennia ago. Residual energy readings suggest they tested increasingly exotic weaponry, including subspace bombs and some kind of singularity generator. Our scientists would be interested in studying the unusual energy echoes that remain.

## Description variant 2 of 2

Asteroid \[From.GetName\] is pockmarked with craters from weapon blasts, and it appears to have been used as a target range by an unknown species roughly two thousand cycles ago. Residual energy readings suggest they tested increasingly exotic weaponry, including subspace bombs and some kind of singularity generator. Analysis of the unusual weapon echoes may prove useful to the Collective.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.3](https://www.stnewhorizons.org/ai/events/story.3.md) after 30 days

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Weapons Target Range"** for -1 days
- **FROM:**
  - Set Deposit: Anomalous Readings

## Triggers (1)

Events this event fires:

- [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Life Finds a Way](https://www.stnewhorizons.org/ai/events/anomaly.4000.md) (`anomaly.4000`)
- depth 3: [Contact Report: Planetary Animalia](https://www.stnewhorizons.org/ai/events/story.3.md) (`story.3`)
- depth 4: [Weapons Target Range](https://www.stnewhorizons.org/ai/events/anomaly.50.md) (`anomaly.50`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
