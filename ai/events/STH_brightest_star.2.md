# The Brightest Star

- **Type:** Event
- **ID:** `STH_brightest_star.2`
- **Listed in:** [Events > STH_brightest_star](https://www.stnewhorizons.org/ai/events/groups/sth-brightest-star.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_brightest_star&selectedEvent=STH_brightest_star.2](https://www.stnewhorizons.org/events.html?namespace=STH_brightest_star&selectedEvent=STH_brightest_star.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_brightest_star` (faction: generic, category: anomaly, 14 events)
- **Title:** The Brightest Star (text key `STH_brightest_star.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_anomaly_brightestStar.txt`

## Description

Having decided that the signal is of no use to us, the young Kelpien can only hope that his signal was not picked up by the Watchful Eye of the Ba'ul. On the Captains instructions the ship leaves a number of long range sensors to keep an eye on events in the Kelai system, but the events of other empires should not concern us.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - Trigger event [STH_brightest_star.201](https://www.stnewhorizons.org/ai/events/STH_brightest_star.201.md) after 10 days
    - **50:**
    - **20:**

### Triggers events

- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.201.md) (`STH_brightest_star.201`)

## Triggered By (1)

Events that fire this event:

- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`) - via option 1 "We have no time for this."

## Triggers (1)

Events this event fires:

- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.201.md) (`STH_brightest_star.201`) - from option 1

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.2.md) (`STH_brightest_star.2`) <- **this event**
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.201.md) (`STH_brightest_star.201`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.3.md) (`STH_brightest_star.3`)
- depth 2: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.12.md) (`STH_brightest_star.12`)
- depth 2: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.4.md) (`STH_brightest_star.4`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.13.md) (`STH_brightest_star.13`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.10.md) (`STH_brightest_star.10`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.5.md) (`STH_brightest_star.5`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.6.md) (`STH_brightest_star.6`)
- depth 4: [The First Kelpien to enter service](https://www.stnewhorizons.org/ai/events/STH_brightest_star.20.md) (`STH_brightest_star.20`)
- depth 4: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.11.md) (`STH_brightest_star.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
