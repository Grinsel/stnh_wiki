# STH_militaryship.100

- **Type:** Event
- **ID:** `STH_militaryship.100`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.100](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_military_ship_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is at peace
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 100
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 20
- Is not an Assimilator
- Is Infester: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_militaryship.100.testing"*
- **Randomly choose one of:**
  - **10:**
    - Log: STH Militaryship.100 - Nothing
  - **10:**
    - Trigger event [STH_militaryship.101](https://www.stnewhorizons.org/ai/events/STH_militaryship.101.md) after 60 days (random delay up to 10 days)
  - **10:**
    - Trigger event [STH_militaryship.130](https://www.stnewhorizons.org/ai/events/STH_militaryship.130.md) after 30 days (random delay up to 360 days)
  - **10:**
    - Trigger event [STH_militaryship.150](https://www.stnewhorizons.org/ai/events/STH_militaryship.150.md) after 50 days (random delay up to 40 days)
  - **10:**
    - Trigger event [STH_militaryship.170](https://www.stnewhorizons.org/ai/events/STH_militaryship.170.md) after 10 days (random delay up to 360 days)
  - **10:**
    - Trigger event [STH_militaryship.180](https://www.stnewhorizons.org/ai/events/STH_militaryship.180.md) after 70 days (random delay up to 30 days)

## Triggers (5)

Events this event fires:

- [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.101.md) (`STH_militaryship.101`) - from the event's own effects (not a specific option)
- [`STH_militaryship.130`](https://www.stnewhorizons.org/ai/events/STH_militaryship.130.md) - from the event's own effects (not a specific option)
- [`STH_militaryship.150`](https://www.stnewhorizons.org/ai/events/STH_militaryship.150.md) - from the event's own effects (not a specific option)
- [Distress call received](https://www.stnewhorizons.org/ai/events/STH_militaryship.170.md) (`STH_militaryship.170`) - from the event's own effects (not a specific option)
- [Medical Conference](https://www.stnewhorizons.org/ai/events/STH_militaryship.180.md) (`STH_militaryship.180`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md) <- **this event**
- depth 1: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.101.md) (`STH_militaryship.101`)
- depth 1: [`STH_militaryship.130`](https://www.stnewhorizons.org/ai/events/STH_militaryship.130.md)
- depth 1: [`STH_militaryship.150`](https://www.stnewhorizons.org/ai/events/STH_militaryship.150.md)
- depth 1: [Distress call received](https://www.stnewhorizons.org/ai/events/STH_militaryship.170.md) (`STH_militaryship.170`)
- depth 1: [Medical Conference](https://www.stnewhorizons.org/ai/events/STH_militaryship.180.md) (`STH_militaryship.180`)
- depth 2: [Station in Danger](https://www.stnewhorizons.org/ai/events/STH_militaryship.131.md) (`STH_militaryship.131`)
- depth 2: [Station in Danger](https://www.stnewhorizons.org/ai/events/STH_militaryship.141.md) (`STH_militaryship.141`)
- depth 2: [`STH_militaryship.149`](https://www.stnewhorizons.org/ai/events/STH_militaryship.149.md)
- depth 2: [SOS received from neighbouring system](https://www.stnewhorizons.org/ai/events/STH_militaryship.160.md) (`STH_militaryship.160`)
- depth 3: [Station Abandoned](https://www.stnewhorizons.org/ai/events/STH_militaryship.132.md) (`STH_militaryship.132`)
- depth 3: [Station Destroyed](https://www.stnewhorizons.org/ai/events/STH_militaryship.133.md) (`STH_militaryship.133`)
- depth 3: [Station SOS call](https://www.stnewhorizons.org/ai/events/STH_militaryship.151.md) (`STH_militaryship.151`)
- depth 3: [Station requesting additional supplies](https://www.stnewhorizons.org/ai/events/STH_militaryship.156.md) (`STH_militaryship.156`)
- depth 3: [Station SOS call](https://www.stnewhorizons.org/ai/events/STH_militaryship.157.md) (`STH_militaryship.157`)
- depth 3: [Station SOS call](https://www.stnewhorizons.org/ai/events/STH_militaryship.158.md) (`STH_militaryship.158`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
