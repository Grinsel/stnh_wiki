# The phenomenon vanishes

- **Type:** Event
- **ID:** `STH_undine_anomaly.6`
- **Listed in:** [Events > STH_undine_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-undine-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_anomaly&selectedEvent=STH_undine_anomaly.6](https://www.stnewhorizons.org/events.html?namespace=STH_undine_anomaly&selectedEvent=STH_undine_anomaly.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_undine_anomaly` (faction: species_8472, category: anomaly, 7 events)
- **Title:** The phenomenon vanishes (text key `STH_undine_anomaly.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_anomaly_undine_variants.txt`

## Description

The strange field completely absorbs , the strange phenomenon seems to be gone as quickly as it first appeared. Later however it is discovered that more than 20 million gigaquads of data has been left into the ship's computers, while the entire ship's database has also been downloaded.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"undine_ship_1"*

## Options (1)

1. Almost like someone tried to communicate with us.

## Option 1 of 1: Almost like someone tried to communicate with us.

Button text key: `STH_undine_anomaly.6.a`

### Effects

- **The owner:**
  - **Add Stored Research:**
    - Type: Physics
    - `amount = 200`
  - **Add Stored Research:**
    - Type: Engineering
    - `amount = 200`
  - **Add Stored Research:**
    - Type: Society
    - `amount = 200`

## Triggered By (2)

Events that fire this event:

- [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.2.md) (`STH_undine_anomaly.2`) - via option 2 "All stop, we shall wait this out!"
- [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.3.md) (`STH_undine_anomaly.3`) - via option 2 "We must wait this out."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_undine_anomaly.0`](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.0.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_anomaly.0`](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.0.md)
- depth 1: [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.1.md) (`STH_undine_anomaly.1`)
- depth 2: [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.2.md) (`STH_undine_anomaly.2`)
- depth 2: [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.3.md) (`STH_undine_anomaly.3`)
- depth 3: [Bio Ship Lost!](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.4.md) (`STH_undine_anomaly.4`)
- depth 3: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.5.md) (`STH_undine_anomaly.5`)
- depth 3: [The phenomenon vanishes](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.6.md) (`STH_undine_anomaly.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
