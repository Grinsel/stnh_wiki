# Cause and Effect

- **Type:** Event
- **ID:** `STH_cause_effect.2`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.2](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** Cause and Effect (text key `STH_cause_effect.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_blackHole` ([image](https://www.stnewhorizons.org/pictures/blackHole.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description

The stellar cartography department has narrowed down the location of the anomaly and sent the location to the bridge ready for further research. Investigating could provide valuable data.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Planet:**
  - **Where:**
    - Is Star: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Star class is **Black Hole** OR Star class is **M-Type Anomaly** OR Star class is **Pulsar**
  - Remember this as target *"sth_cause_effect_location"*

## Options (2)

1. Take the ship in closer to the event horizon.
2. We have no time for this.

## Option 1 of 2: Take the ship in closer to the event horizon.

Button text key: `STH_silence_event.2.a`

### Effects

- **Enable special project:**
  - Name: The results of cause and effects
  - Location: Event Target:Sth Cause Effect Location

## Option 2 of 2: We have no time for this.

Button text key: `STH_cause_effect.1.b`

### Effects

- **The owner:**
  - **Add Stored Research:**
    - Type: Physics
    - `amount = -50`

## Triggered By (1)

Events that fire this event:

- [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.1.md) (`STH_cause_effect.1`) - via option 1 "Send a Ship."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_cause_effect.100`](https://www.stnewhorizons.org/ai/events/STH_cause_effect.100.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_cause_effect.100`](https://www.stnewhorizons.org/ai/events/STH_cause_effect.100.md)
- depth 1: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.1.md) (`STH_cause_effect.1`)
- depth 2: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.2.md) (`STH_cause_effect.2`) <- **this event**
- depth 2: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.3.md) (`STH_cause_effect.3`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
