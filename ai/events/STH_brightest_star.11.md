# The Brightest Star

- **Type:** Event
- **ID:** `STH_brightest_star.11`
- **Listed in:** [Events > STH_brightest_star](https://www.stnewhorizons.org/ai/events/groups/sth-brightest-star.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_brightest_star&selectedEvent=STH_brightest_star.11](https://www.stnewhorizons.org/events.html?namespace=STH_brightest_star&selectedEvent=STH_brightest_star.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_brightest_star` (faction: generic, category: anomaly, 14 events)
- **Title:** The Brightest Star (text key `STH_brightest_star.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_anomaly_brightestStar.txt`

## Description

Once again the crew within the shuttle prove why the pilots of the \[Root.GetName\] are the best at what they do. The team slips out from underneath the gaze of the dangerous Ba'ul watchtowers and escapes safely back to the waiting ship hidden out of reach.

The Kelpien expresses his extreme gratitude for all the help and pledges to repay this great debt owed. Saru asks that he may serve us as an officer in our fleet once he completes his academy training. In order to do this he must obtain sponsorship from \[Root.GetLeaderName\].

## Options (2)

1. Sponsor the Kelpien's admission.
2. The research will suffice.

## Option 1 of 2: Sponsor the Kelpien's admission.

Button text key: `STH_brightest_star.11.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_brightest_star.20](https://www.stnewhorizons.org/ai/events/STH_brightest_star.20.md) after 2500 days (random delay up to 200 days)

### Triggers events

- [The First Kelpien to enter service](https://www.stnewhorizons.org/ai/events/STH_brightest_star.20.md) (`STH_brightest_star.20`)

## Option 2 of 2: The research will suffice.

Button text key: `STH_brightest_star.11.b`

### Effects

- **The owner:**
  - Gain Influence +500, Society Research +1000

## Triggered By (1)

Events that fire this event:

- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.10.md) (`STH_brightest_star.10`) - via option 1 "Get us back to the ship."

## Triggers (1)

Events this event fires:

- [The First Kelpien to enter service](https://www.stnewhorizons.org/ai/events/STH_brightest_star.20.md) (`STH_brightest_star.20`) - from option 1

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.2.md) (`STH_brightest_star.2`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.201.md) (`STH_brightest_star.201`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.3.md) (`STH_brightest_star.3`)
- depth 2: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.12.md) (`STH_brightest_star.12`)
- depth 2: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.4.md) (`STH_brightest_star.4`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.13.md) (`STH_brightest_star.13`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.10.md) (`STH_brightest_star.10`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.5.md) (`STH_brightest_star.5`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.6.md) (`STH_brightest_star.6`)
- depth 4: [The First Kelpien to enter service](https://www.stnewhorizons.org/ai/events/STH_brightest_star.20.md) (`STH_brightest_star.20`)
- depth 4: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.11.md) (`STH_brightest_star.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
