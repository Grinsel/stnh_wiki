# Derelict Shipyard

- **Type:** Event
- **ID:** `anomaly.25`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.25](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.25)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Derelict Shipyard (text key `anomaly.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

A large portion of asteroid \[From.GetName\] has been hollowed out to allow for the construction of some kind of shipyard. It has been abandoned and exposed to the vacuum of space for centuries - if anything useful remained, it has already been looted by previous explorers. The design of the shipyard itself is unique, however, and much could potentially be learned by its study.

## Description variant 2 of 2

A large portion of asteroid \[From.GetName\] has been hollowed out to allow for the construction of some kind of shipyard. It has been abandoned and exposed to the vacuum of space for hundreds of cycles - we have not detected anything useful onboard. The design of the shipyard itself is unique, however, and much could potentially be learned by its assimilation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (2)

1. We should study its construction.
2. The technological distinctiveness will be added to our own.

## Option 1 of 2: We should study its construction.

Button text key: `anomaly.25.a`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Derelict Shipyard"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Wreckage

## Option 2 of 2: The technological distinctiveness will be added to our own.

Button text key: `anomaly.25.a.borg`

### Effects

- **Exclusive Trigger:**
  - **The owner:**
    - Is an Assimilator empire
- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Derelict Shipyard"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Wreckage

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Derelict Shipyard](https://www.stnewhorizons.org/ai/events/anomaly.25.md) (`anomaly.25`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
