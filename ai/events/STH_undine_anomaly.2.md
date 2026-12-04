# A disturbance in the Fluidic Realm

- **Type:** Event
- **ID:** `STH_undine_anomaly.2`
- **Listed in:** [Events > STH_undine_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-undine-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_anomaly&selectedEvent=STH_undine_anomaly.2](https://www.stnewhorizons.org/events.html?namespace=STH_undine_anomaly&selectedEvent=STH_undine_anomaly.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_undine_anomaly` (faction: species_8472, category: anomaly, 7 events)
- **Title:** A disturbance in the Fluidic Realm (text key `STH_undine_anomaly.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_twisteddistortions1` ([image](https://www.stnewhorizons.org/pictures/twisteddistortions1.webp))
- **Source file:** `STH_anomaly_undine_variants.txt`

## Description

All attempts to use the engines to break free of the fields grip have proved ineffective. Our crews are reporting that the field has breached our ships outer membranes and is encroaching on the ships interior warping and distorting everything in touches.

## Options (2)

1. All power to the bio-drives!
2. All stop, we shall wait this out!

## Option 1 of 2: All power to the bio-drives!

Button text key: `STH_undine_anomaly.2.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_undine_anomaly.4](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.4.md) after 5 days (random delay up to 3 days)
    - **40:**
      - Trigger event [STH_undine_anomaly.5](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.5.md) after 5 days (random delay up to 3 days)

### Triggers events

- [Bio Ship Lost!](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.4.md) (`STH_undine_anomaly.4`)
- [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.5.md) (`STH_undine_anomaly.5`)

## Option 2 of 2: All stop, we shall wait this out!

Button text key: `STH_undine_anomaly.2.b`

### Effects

- Trigger event [STH_undine_anomaly.6](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.6.md) after 5 days (random delay up to 3 days)

### Triggers events

- [The phenomenon vanishes](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.6.md) (`STH_undine_anomaly.6`)

## Triggered By (1)

Events that fire this event:

- [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.1.md) (`STH_undine_anomaly.1`) - via option 1 "Attempt to break free of the field."

## Triggers (3)

Events this event fires:

- [Bio Ship Lost!](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.4.md) (`STH_undine_anomaly.4`) - from option 1
- [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.5.md) (`STH_undine_anomaly.5`) - from option 1
- [The phenomenon vanishes](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.6.md) (`STH_undine_anomaly.6`) - from option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_undine_anomaly.0`](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.0.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_anomaly.0`](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.0.md)
- depth 1: [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.1.md) (`STH_undine_anomaly.1`)
- depth 2: [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.2.md) (`STH_undine_anomaly.2`) <- **this event**
- depth 2: [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.3.md) (`STH_undine_anomaly.3`)
- depth 3: [Bio Ship Lost!](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.4.md) (`STH_undine_anomaly.4`)
- depth 3: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.5.md) (`STH_undine_anomaly.5`)
- depth 3: [The phenomenon vanishes](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.6.md) (`STH_undine_anomaly.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
