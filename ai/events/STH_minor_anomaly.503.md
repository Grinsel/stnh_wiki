# Chaos Clothed

- **Type:** Event
- **ID:** `STH_minor_anomaly.503`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.503](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.503)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Chaos Clothed (text key `STH_minor_anomaly.503.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_derelict_ship` ([image](https://www.stnewhorizons.org/pictures/derelict_ship.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Despite madness all over the ship, scientist \[Root.GetLeaderName\] managed to synthesize a cure and distribute it throughout the ship's ventillation system. With the emergency over, the away team has suggested that the undamaged sensor logs on the derelict could be used to trace its origin.

**Condition** (this text is used if):

- **The owner:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"derelict_ship_doctor"* is set

## Description variant 2 of 2

Despite madness all over the ship, Doctor \[derelictship_doctor.GetName\] managed to synthesize a cure and distribute it throughout the ship's ventillation system. With the emergency over, the away team has suggested that the undamaged sensor logs on the derelict could be used to trace its origin.

**Condition** (this text is used if):

- **The owner:**
  - **For any owned leader where:**
    - Leader flag *"derelict_ship_doctor"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source (3rd level):**
  - Remember this as target *"derelict_ship_location"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
- ***Behind the scenes:***
  - **The source (3rd level):**
    - Destroy Ambient Object: This
  - **Enable special project:**
    - Name: Determine Derelict Ship Origin
    - Owner: Root
    - Location: This
  - **The fleet:**
    - Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.501.md) (`STH_minor_anomaly.501`) - via option 1 "Investigate a cure.", option 2 "Send Doctor \[derelictship_doctor.GetName\].", option 3 "Send a doctor!"

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.501.md) (`STH_minor_anomaly.501`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.501.md) (`STH_minor_anomaly.501`)
- depth 1: [Chaos Clothed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.503.md) (`STH_minor_anomaly.503`) <- **this event**
- depth 1: [Severed Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.504.md) (`STH_minor_anomaly.504`)
- depth 1: [Scarred by Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.505.md) (`STH_minor_anomaly.505`)
- depth 1: [Consumed by Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.506.md) (`STH_minor_anomaly.506`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
