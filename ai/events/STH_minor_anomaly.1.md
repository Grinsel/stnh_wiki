# Objects In Space

- **Type:** Event
- **ID:** `STH_minor_anomaly.1`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.1](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Objects In Space (text key `STH_minor_anomaly.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_alienProbe` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

After several hours of searching, the crew of the \[Root.GetName\] seem about to give up the search for the mysterious signal. However, the Science Officer detects a very subtle shift in subspace that indicates the presence of an object hidden in plain sight.

The Science Officer suggests that a concentrated tachyon emission from the \[Root.GetName\]'s main deflector dish may be sufficient to reveal the object, as the subspace shift bears many similarities to existing cloaking technology.

## Options (2)

1. Activate the beam.
2. Abandon the search. It's too risky.

## Option 1 of 2: Activate the beam.

Button text key: `STH_minor_anomaly.1.a`

### Effects

- **Randomly choose one of:**
  - **10:**
    - **Modifier:**
      - `factor = 1.25`
      - **The leader:**
        - +2 Has Total Skill
    - **Modifier:**
      - `factor = 1.5`
      - **The leader:**
        - +3 Has Total Skill
    - **Modifier:**
      - `factor = 1.75`
      - **The leader:**
        - +4 Has Total Skill
    - **Modifier:**
      - `factor = 2`
      - **The leader:**
        - Has Total Skill: at least 5
    - Trigger event [STH_minor_anomaly.2](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.2.md) after 2 days
  - **10:**
    - Trigger event [STH_minor_anomaly.5](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.5.md) after 2 days

### Triggers events

- [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.2.md) (`STH_minor_anomaly.2`)
- [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.5.md) (`STH_minor_anomaly.5`)

## Option 2 of 2: Abandon the search. It's too risky.

Button text key: `STH_minor_anomaly.1.b`

## Triggers (2)

Events this event fires:

- [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.2.md) (`STH_minor_anomaly.2`) - from option 1
- [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.5.md) (`STH_minor_anomaly.5`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.1.md) (`STH_minor_anomaly.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.1.md) (`STH_minor_anomaly.1`) <- **this event**
- depth 1: [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.2.md) (`STH_minor_anomaly.2`)
- depth 1: [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.5.md) (`STH_minor_anomaly.5`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
