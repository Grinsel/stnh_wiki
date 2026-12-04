# Special Project Failed

- **Type:** Event
- **ID:** `anomaly_failure.4011`
- **Listed in:** [Events > anomaly_failure](https://www.stnewhorizons.org/ai/events/groups/anomaly-failure.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4011](https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4011)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly_failure` (faction: generic, category: anomaly, 13 events)
- **Title:** Special Project Failed (text key `PROJECT_FAILURE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `failures.txt`

## Description

Having searched the ship and inspected the crew's remains, Science Officer \[Root.GetLeaderName\] has deduced that the crewmembers must have killed each other. The solitude and confinement of space travel can break even the strongest of minds.

## Options (1)

1. Worrying.

## Option 1 of 1: Worrying.

Button text key: `WORRYING`

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly_failure.4012](https://www.stnewhorizons.org/ai/events/anomaly_failure.4012.md) after 10 days
  - **The source's source:**
    - Destroy Ambient Object: This

### Triggers events

- [Critical Failure](https://www.stnewhorizons.org/ai/events/anomaly_failure.4012.md) (`anomaly_failure.4012`)

## Triggers (1)

Events this event fires:

- [Critical Failure](https://www.stnewhorizons.org/ai/events/anomaly_failure.4012.md) (`anomaly_failure.4012`) - from option 1

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Critical Failure](https://www.stnewhorizons.org/ai/events/anomaly_failure.4012.md) (`anomaly_failure.4012`)
- depth 3: [Special Project Failed](https://www.stnewhorizons.org/ai/events/anomaly_failure.4011.md) (`anomaly_failure.4011`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
