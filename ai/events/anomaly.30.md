# Junkyard

- **Type:** Event
- **ID:** `anomaly.30`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.30](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.30)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Junkyard (text key `anomaly.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

This asteroid was evidently used as a junkyard by someone at some point in the distant past. All manner of discarded machinery and metallic refuse has been deposited inside the asteroid's weak gravity well, being slowly pulled into the jumble of debris that now covers the surface. There is nothing of particular value to be found here, but a lot of the metal could be salvaged by a mining station.

## Description variant 2 of 2

This asteroid was used as a junkyard by imperfect beings in the distant past. All manner of discarded machinery and metallic refuse has been deposited inside the asteroid's weak gravity well, being slowly pulled into the jumble of debris that now covers the surface. There is nothing of particular value to be found here, but a lot of the metal could be salvaged by a mining station to add to the Collective.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (2)

1. We should recycle what we can.
2. It will be assimilated.

## Option 1 of 2: We should recycle what we can.

Button text key: `anomaly.30.a`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Junkyard"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Mine

## Option 2 of 2: It will be assimilated.

Button text key: `anomaly.30.a.borg`

### Effects

- **Exclusive Trigger:**
  - **The owner:**
    - Is an Assimilator empire
- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Junkyard"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Mine

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Junkyard](https://www.stnewhorizons.org/ai/events/anomaly.30.md) (`anomaly.30`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
