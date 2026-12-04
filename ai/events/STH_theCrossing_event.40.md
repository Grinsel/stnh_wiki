# The Crossing

- **Type:** Event
- **ID:** `STH_theCrossing_event.40`
- **Listed in:** [Events > STH_theCrossing_event](https://www.stnewhorizons.org/ai/events/groups/sth-thecrossing-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.40](https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.40)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theCrossing_event` (faction: generic, category: anomaly, 18 events)
- **Title:** The Crossing (text key `STH_theCrossing_event.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_theCrossing4` ([image](https://www.stnewhorizons.org/pictures/theCrossing4.webp))
- **Source file:** `STH_anomaly_theCrossing.txt`

## Description

The ship's communications officer volunteers to be 'possessed' by one of the wisps, in order to attempt to learn more from them. Moments after the blue ball of light passed through their EVA suit, an attempt is made to enter conversation.

Surprised by the willingness to talk, the wisp indicates that it belongs to a non-corporeal species and that the vessel they are within sustains it and its people. The vessel is failing through lack of repair however, and the wisps have had to resort to possessing the corporeal bodies of aliens in order to survive.

## Options (2)

1. Offer to repair the vessel.
2. Exploit the vessel's weakened state.

## Option 1 of 2: Offer to repair the vessel.

Button text key: `STH_theCrossing_event.40.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `add = 10`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `add = 20`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `add = 30`
        - **The leader:**
          - +4 Has Total Skill
      - **Modifier:**
        - `add = 40`
        - **The leader:**
          - Has Total Skill: at least 5
      - Trigger event [STH_theCrossing_event.41](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.41.md) after 1 days
    - **50:**
      - Trigger event [STH_theCrossing_event.42](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.42.md) after 1 days

### Triggers events

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.41.md) (`STH_theCrossing_event.41`)
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.42.md) (`STH_theCrossing_event.42`)

## Option 2 of 2: Exploit the vessel's weakened state.

Button text key: `STH_theCrossing_event.40.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `add = 5`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `add = 10`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `add = 15`
        - **The leader:**
          - +4 Has Total Skill
      - **Modifier:**
        - `add = 20`
        - **The leader:**
          - Has Total Skill: at least 5
      - Trigger event [STH_theCrossing_event.45](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.45.md) after 1 days
    - **50:**
      - Trigger event [STH_theCrossing_event.46](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.46.md) after 1 days
    - **50:**
      - **Modifier:**
        - `add = -10`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `add = -20`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `add = -30`
        - **The leader:**
          - +4 Has Total Skill
      - **Modifier:**
        - `add = -40`
        - **The leader:**
          - Has Total Skill: at least 5
      - Trigger event [STH_theCrossing_event.47](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.47.md) after 1 days

### Triggers events

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.45.md) (`STH_theCrossing_event.45`)
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.46.md) (`STH_theCrossing_event.46`)
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.47.md) (`STH_theCrossing_event.47`)

## Triggered By (1)

Events that fire this event:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) (`STH_theCrossing_event.30`) - via option 1 "Attempt a dialogue."

## Triggers (5)

Events this event fires:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.41.md) (`STH_theCrossing_event.41`) - from option 1
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.42.md) (`STH_theCrossing_event.42`) - from option 1
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.45.md) (`STH_theCrossing_event.45`) - from option 2
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.46.md) (`STH_theCrossing_event.46`) - from option 2
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.47.md) (`STH_theCrossing_event.47`) - from option 2

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`)
- depth 1: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`)
- depth 2: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) (`STH_theCrossing_event.30`)
- depth 3: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.40.md) (`STH_theCrossing_event.40`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
