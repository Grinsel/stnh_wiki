# Into the Nexus

- **Type:** Event
- **ID:** `STH_galactic_features.3012`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3012](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3012)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Into the Nexus (text key `STH_galactic_features.3012.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nexus_ships` ([image](https://www.stnewhorizons.org/pictures/nexus_ships.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The ship safely travels deeper into the Nexus and closer to the damaged ships, which are clearly close to being destroyed. The senior staff suggest beaming the refugees free or using the tractor beam to pull the ships into the hangar bay.

**Condition** (this text is used if):

- Country flag *"nexus_into_nexus"* is set

## Description variant 2 of 3

The transporter chief reports that the attempt to beam the refugees free was met with failure, it appears the effects of the energy ribbon were dissipating the lock on the passengers who appear to be phasing in and out of this reality.

**Condition** (this text is used if):

- **Not:** Country flag *"nexus_transporter_1"* is set

## Description variant 3 of 3

The suggestion to use the tractor beam was met with silence, finally the chief engineer speaks out. 'Sir... the tractor beam wont be installed until Tuesday'.

**Condition** (this text is used if):

- **Not:** Country flag *"nexus_tractor_beam"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"nexus_ship"* is set
  - Remember this as target *"nexus_ship"*

## Options (3)

1. Attempt the transporter.
2. Use the Tractor Beam.
3. Use the deflector to disperse the Nexus effects.

## Option 1 of 3: Attempt the transporter.

Button text key: `STH_galactic_features.3012.a`

### Effects

- **Randomly choose one of:**
  - **1:**
    - **Modifier:**
      - `factor = 20`
      - Country flag *"nexus_into_nexus"* is set
    - Trigger event [STH_galactic_features.3008](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md)
  - **1:**
    - Trigger event [STH_galactic_features.3007](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md)

### Triggers events

- [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md) (`STH_galactic_features.3007`)
- [El-Aurians Rescued](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md) (`STH_galactic_features.3008`)

## Option 2 of 3: Use the Tractor Beam.

Button text key: `STH_galactic_features.3012.b`

### Shows if

The option is only shown if:

- **Not:** Country flag *"nexus_tractor_beam"* is set

### Effects

- Set country flag *"nexus_tractor_beam"*
- **Randomly choose one of:**
  - **1:**
    - **Modifier:**
      - `factor = 1.5`
      - Country flag *"nexus_into_nexus"* is set
    - Trigger event [STH_galactic_features.3008](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md)
  - **1:**
    - Trigger event [STH_galactic_features.3007](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md)

### Triggers events

- [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md) (`STH_galactic_features.3007`)
- [El-Aurians Rescued](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md) (`STH_galactic_features.3008`)

### Flags set

`nexus_tractor_beam`

## Option 3 of 3: Use the deflector to disperse the Nexus effects.

Button text key: `STH_galactic_features.3012.c`

### Shows if

The option is only shown if:

- **Not:** Country flag *"nexus_take_2"* is set

### Effects

- Set country flag *"nexus_deflector"*
- Trigger event [STH_galactic_features.3008](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md) after 1 days

### Triggers events

- [El-Aurians Rescued](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md) (`STH_galactic_features.3008`)

### Flags set

`nexus_deflector`

## Triggered By (2)

Events that fire this event:

- [Entering the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3006.md) (`STH_galactic_features.3006`) - via option 1 "Move deeper into the Nexus."
- [Rescue attempt failed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3013.md) (`STH_galactic_features.3013`) - via option 1 "Head deeper in."

## Triggers (2)

Events this event fires:

- [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md) (`STH_galactic_features.3007`) - from option 1, option 2
- [El-Aurians Rescued](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md) (`STH_galactic_features.3008`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`)
- depth 1: [Transports destroyed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3002.md) (`STH_galactic_features.3002`)
- depth 1: [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3004.md) (`STH_galactic_features.3004`)
- depth 1: [Research gained](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3005.md) (`STH_galactic_features.3005`)
- depth 1: [Entering the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3006.md) (`STH_galactic_features.3006`)
- depth 2: [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md) (`STH_galactic_features.3007`)
- depth 2: [El-Aurians Rescued](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md) (`STH_galactic_features.3008`)
- depth 2: [Into the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3012.md) (`STH_galactic_features.3012`) <- **this event**
- depth 2: [Rescue attempt failed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3013.md) (`STH_galactic_features.3013`)
- depth 3: [Leaving the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3009.md) (`STH_galactic_features.3009`)
- depth 3: [\[lost_leader.GetName\] lost to the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3010.md) (`STH_galactic_features.3010`)
- depth 3: [Ship damaged within the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3011.md) (`STH_galactic_features.3011`)

## Flags set by this event

`nexus_deflector`, `nexus_tractor_beam`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
