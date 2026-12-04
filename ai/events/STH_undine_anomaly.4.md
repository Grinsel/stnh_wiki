# Bio Ship Lost!

- **Type:** Event
- **ID:** `STH_undine_anomaly.4`
- **Listed in:** [Events > STH_undine_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-undine-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_anomaly&selectedEvent=STH_undine_anomaly.4](https://www.stnewhorizons.org/events.html?namespace=STH_undine_anomaly&selectedEvent=STH_undine_anomaly.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_undine_anomaly` (faction: species_8472, category: anomaly, 7 events)
- **Title:** Bio Ship Lost! (text key `STH_undine_anomaly.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_anomaly_undine_variants.txt`

## Description

Pushing the bio-drives beyond their tolerances in a bit to escape the phenomenon produces so much stress to the ship's hull that the ship is ripped apart with the lost of all Undine Warriors onboard.

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_undine_anomaly.4.a`

### Effects

- **Kill leader:**
  - Show Notification: **no**
- Destroy Ship: THIS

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
- depth 3: [Bio Ship Lost!](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.4.md) (`STH_undine_anomaly.4`) <- **this event**
- depth 3: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.5.md) (`STH_undine_anomaly.5`)
- depth 3: [The phenomenon vanishes](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.6.md) (`STH_undine_anomaly.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
