# The Brightest Star

- **Type:** Event
- **ID:** `STH_brightest_star.3`
- **Listed in:** [Events > STH_brightest_star](https://www.stnewhorizons.org/ai/events/groups/sth-brightest-star.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_brightest_star&selectedEvent=STH_brightest_star.3](https://www.stnewhorizons.org/events.html?namespace=STH_brightest_star&selectedEvent=STH_brightest_star.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_brightest_star` (faction: generic, category: anomaly, 14 events)
- **Title:** The Brightest Star (text key `STH_brightest_star.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_anomaly_brightestStar.txt`

## Description

Our scientists have located the exact location of the signal, just outside of a village belonging to the Kelpiens. Despite the Ba'ul being less technologically advanced than us, they would still detect a transporter signal, the only option is to take a shuttle to extract the alien. The mission will be risky and the Ba'ul are still capable of shooting down one of our small craft and would take any intrusion into their space as an act of aggression.

## Options (1)

1. Start the rescue mission.

## Option 1 of 1: Start the rescue mission.

Button text key: `STH_brightest_star.3.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Has Base Skill: more than 3
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Is Hero: **yes**
      - Trigger event [STH_brightest_star.4](https://www.stnewhorizons.org/ai/events/STH_brightest_star.4.md) after 30 days
    - **10:**
      - Trigger event [STH_brightest_star.12](https://www.stnewhorizons.org/ai/events/STH_brightest_star.12.md) after 30 days
    - **15:**
      - Trigger event [STH_brightest_star.201](https://www.stnewhorizons.org/ai/events/STH_brightest_star.201.md) after 30 days

### Triggers events

- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.4.md) (`STH_brightest_star.4`)
- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.12.md) (`STH_brightest_star.12`)
- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.201.md) (`STH_brightest_star.201`)

## Triggered By (1)

Events that fire this event:

- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`) - via option 2 "Send a team immediately."

## Triggers (3)

Events this event fires:

- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.4.md) (`STH_brightest_star.4`) - from option 1
- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.12.md) (`STH_brightest_star.12`) - from option 1
- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.201.md) (`STH_brightest_star.201`) - from option 1

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.2.md) (`STH_brightest_star.2`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.201.md) (`STH_brightest_star.201`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.3.md) (`STH_brightest_star.3`) <- **this event**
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
