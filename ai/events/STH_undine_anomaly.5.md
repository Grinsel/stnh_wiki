# Ship breaks free

- **Type:** Event
- **ID:** `STH_undine_anomaly.5`
- **Listed in:** [Events > STH_undine_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-undine-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_anomaly&selectedEvent=STH_undine_anomaly.5](https://www.stnewhorizons.org/events.html?namespace=STH_undine_anomaly&selectedEvent=STH_undine_anomaly.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_undine_anomaly` (faction: species_8472, category: anomaly, 7 events)
- **Title:** Ship breaks free (text key `STH_undine_anomaly.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_anomaly_undine_variants.txt`

## Description

Pushing the bio-drives over their tolerances causes severe stress to the ship's hull and it starts to break in areas mostly affected by the phenomenon, but finally the ship is able to break free after sustaining damage, but is free to continue it's mission.

## Options (1)

1. Nothing can stop our will.

## Option 1 of 1: Nothing can stop our will.

Button text key: `STH_undine_anomaly.5.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - +20 Reduce Hp Percent
    - **33:**
      - +50 Reduce Hp Percent
    - **33:**
      - +70 Reduce Hp Percent

## Triggered By (2)

Events that fire this event:

- [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.2.md) (`STH_undine_anomaly.2`) - via option 1 "All power to the bio-drives!"
- [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.3.md) (`STH_undine_anomaly.3`) - via option 1 "Divert all power to the engines!"

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_undine_anomaly.0`](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.0.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_anomaly.0`](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.0.md)
- depth 1: [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.1.md) (`STH_undine_anomaly.1`)
- depth 2: [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.2.md) (`STH_undine_anomaly.2`)
- depth 2: [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.3.md) (`STH_undine_anomaly.3`)
- depth 3: [Bio Ship Lost!](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.4.md) (`STH_undine_anomaly.4`)
- depth 3: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.5.md) (`STH_undine_anomaly.5`) <- **this event**
- depth 3: [The phenomenon vanishes](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.6.md) (`STH_undine_anomaly.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
