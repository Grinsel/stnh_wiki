# Caught in a time loop

- **Type:** Event
- **ID:** `STH_cause_effect.10`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.10](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** Caught in a time loop (text key `STH_cause_effect.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description

An officer reports that something is emerging from the distortion and an unidentified starship emerges. The ship is on a collision course with the \[cause_effect_leader.GetName\], just a few seconds from impact and the helm still fails to respond. There is no response when the \[cause_effect_leader.GetName\] hails the other ship. The Captain asks for suggestions. Someone suggests putting the engines into full reverse in a bid to avoid the collision, while the Science Officer alternatively suggests using the tractor beam to alter the ship's trajectory.

## Options (4)

1. Order full reverse.
2. Order full reverse once again.
3. Order the tractor beam.
4. Order full reverse once again.

## Option 1 of 4: Order full reverse.

Button text key: `STH_cause_effect.10.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"STH_CnE_fullreverse_1"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.13](https://www.stnewhorizons.org/ai/events/STH_cause_effect.13.md)
  - **The owner:**
    - Set country flag *"STH_CnE_loop_2"*
  - **The owner:**
    - Set country flag *"STH_CnE_fullreverse_2"*

### Triggers events

- [The Final Loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.13.md) (`STH_cause_effect.13`)

### Flags set

`STH_CnE_fullreverse_2`, `STH_CnE_loop_2`

## Option 2 of 4: Order full reverse once again.

Button text key: `STH_cause_effect.10.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"STH_CnE_tractor_1"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.11](https://www.stnewhorizons.org/ai/events/STH_cause_effect.11.md)
  - **The owner:**
    - Set country flag *"STH_CnE_loop_1"*

### Triggers events

- [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.11.md) (`STH_cause_effect.11`)

### Flags set

`STH_CnE_loop_1`

## Option 3 of 4: Order the tractor beam.

Button text key: `STH_cause_effect.10.c`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"STH_CnE_fullreverse_1"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.11](https://www.stnewhorizons.org/ai/events/STH_cause_effect.11.md)
  - **The owner:**
    - Set country flag *"STH_CnE_loop_1"*

### Triggers events

- [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.11.md) (`STH_cause_effect.11`)

### Flags set

`STH_CnE_loop_1`

## Option 4 of 4: Order full reverse once again.

Button text key: `STH_cause_effect.10.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"STH_CnE_tractor_1"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.13](https://www.stnewhorizons.org/ai/events/STH_cause_effect.13.md)
  - **The owner:**
    - Set country flag *"STH_CnE_loop_2"*
  - **The owner:**
    - Set country flag *"STH_CnE_tractor_2"*

### Triggers events

- [The Final Loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.13.md) (`STH_cause_effect.13`)

### Flags set

`STH_CnE_loop_2`, `STH_CnE_tractor_2`

## Triggered By (1)

Events that fire this event:

- [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.9.md) (`STH_cause_effect.9`) - via option 1 "Proceed..."

## Triggers (2)

Events this event fires:

- [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.11.md) (`STH_cause_effect.11`) - from option 2, option 3
- [The Final Loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.13.md) (`STH_cause_effect.13`) - from option 1, option 4

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`)
- depth 1: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.5.md) (`STH_cause_effect.5`)
- depth 2: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.6.md) (`STH_cause_effect.6`)
- depth 3: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.7.md) (`STH_cause_effect.7`)
- depth 4: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.8.md) (`STH_cause_effect.8`)
- depth 5: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.9.md) (`STH_cause_effect.9`)
- depth 6: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.10.md) (`STH_cause_effect.10`) <- **this event**

## Flags set by this event

`STH_CnE_fullreverse_2`, `STH_CnE_loop_1`, `STH_CnE_loop_2`, `STH_CnE_tractor_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
