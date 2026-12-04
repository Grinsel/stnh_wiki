# The Crossing

- **Type:** Event
- **ID:** `STH_theCrossing_event.1`
- **Listed in:** [Events > STH_theCrossing_event](https://www.stnewhorizons.org/ai/events/groups/sth-thecrossing-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theCrossing_event` (faction: generic, category: anomaly, 18 events)
- **Title:** The Crossing (text key `STH_theCrossing_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_theCrossing1` ([image](https://www.stnewhorizons.org/pictures/theCrossing1.webp))
- **Source file:** `STH_anomaly_theCrossing.txt`

## Description

Entering orbit of \[From.GetName\], the unusual subspace readings are quickly determined to be radiating from a vessel on a rapid intercept course.

Not matching any known hull configuration, the intentions of the ship are impossible to ascertain. Initial hails are met with silence.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **yes**

## Options (2)

1. Maintain hailing frequencies.
2. Full reverse.

## Option 1 of 2: Maintain hailing frequencies.

Button text key: `STH_theCrossing_event.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theCrossing_event.10](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) after 1 days

### Triggers events

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`)

## Option 2 of 2: Full reverse.

Button text key: `STH_theCrossing_event.1.b`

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
      - Trigger event [STH_theCrossing_event.2](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.2.md) after 1 days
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
      - Trigger event [STH_theCrossing_event.3](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.3.md) after 1 days
    - **50:**
      - Trigger event [STH_theCrossing_event.10](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) after 1 days

### Triggers events

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.2.md) (`STH_theCrossing_event.2`)
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.3.md) (`STH_theCrossing_event.3`)
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`)

## Triggers (3)

Events this event fires:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.2.md) (`STH_theCrossing_event.2`) - from option 2
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.3.md) (`STH_theCrossing_event.3`) - from option 2
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`) - from option 1, option 2

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`) <- **this event**
- depth 1: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`)
- depth 1: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.2.md) (`STH_theCrossing_event.2`)
- depth 1: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.3.md) (`STH_theCrossing_event.3`)
- depth 2: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.20.md) (`STH_theCrossing_event.20`)
- depth 2: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.21.md) (`STH_theCrossing_event.21`)
- depth 2: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.22.md) (`STH_theCrossing_event.22`)
- depth 2: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) (`STH_theCrossing_event.30`)
- depth 3: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.40.md) (`STH_theCrossing_event.40`)
- depth 3: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.50.md) (`STH_theCrossing_event.50`)
- depth 4: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.41.md) (`STH_theCrossing_event.41`)
- depth 4: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.42.md) (`STH_theCrossing_event.42`)
- depth 4: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.45.md) (`STH_theCrossing_event.45`)
- depth 4: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.46.md) (`STH_theCrossing_event.46`)
- depth 4: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.47.md) (`STH_theCrossing_event.47`)
- depth 4: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.51.md) (`STH_theCrossing_event.51`)
- depth 4: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.52.md) (`STH_theCrossing_event.52`)
- depth 4: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.55.md) (`STH_theCrossing_event.55`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
