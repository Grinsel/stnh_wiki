# A disturbance in the Fluidic Realm

- **Type:** Event
- **ID:** `STH_undine_anomaly.1`
- **Listed in:** [Events > STH_undine_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-undine-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_anomaly&selectedEvent=STH_undine_anomaly.1](https://www.stnewhorizons.org/events.html?namespace=STH_undine_anomaly&selectedEvent=STH_undine_anomaly.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_undine_anomaly` (faction: species_8472, category: anomaly, 7 events)
- **Title:** A disturbance in the Fluidic Realm (text key `STH_undine_anomaly.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_twistedphenomenon1` ([image](https://www.stnewhorizons.org/pictures/twistedphenomenon1.webp))
- **Source file:** `STH_anomaly_undine_variants.txt`

## Description

One of our Bio-Vessels the \[undine_ship_1.GetName\] has been trapped in a strange field whilst investigating an unusual phenomenon, the phenomenon enveloped our ship before it could react or retreat.

It is unlike anything we have encountered before.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"undine_vanguard"* is set
  - **None of these:**
    - Country flag *"undine_twisted_event_fired"* is set
    - Is not an Assimilator

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"undine_twisted_event_fired"*
- Remember this as target *"undine_ship_1"*

## Options (2)

1. Attempt to break free of the field.
2. We should study the phenomenon.

## Option 1 of 2: Attempt to break free of the field.

Button text key: `STH_undine_anomaly.1.a`

### Effects

- Trigger event [STH_undine_anomaly.2](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.2.md) after 5 days (random delay up to 3 days)

### Triggers events

- [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.2.md) (`STH_undine_anomaly.2`)

## Option 2 of 2: We should study the phenomenon.

Button text key: `STH_undine_anomaly.1.b`

### Effects

- Trigger event [STH_undine_anomaly.3](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.3.md) after 5 days (random delay up to 3 days)

### Triggers events

- [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.3.md) (`STH_undine_anomaly.3`)

## Triggered By (1)

Events that fire this event:

- [`STH_undine_anomaly.0`](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.0.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.2.md) (`STH_undine_anomaly.2`) - from option 1
- [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.3.md) (`STH_undine_anomaly.3`) - from option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_undine_anomaly.0`](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.0.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_anomaly.0`](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.0.md)
- depth 1: [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.1.md) (`STH_undine_anomaly.1`) <- **this event**
- depth 2: [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.2.md) (`STH_undine_anomaly.2`)
- depth 2: [A disturbance in the Fluidic Realm](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.3.md) (`STH_undine_anomaly.3`)
- depth 3: [Bio Ship Lost!](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.4.md) (`STH_undine_anomaly.4`)
- depth 3: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.5.md) (`STH_undine_anomaly.5`)
- depth 3: [The phenomenon vanishes](https://www.stnewhorizons.org/ai/events/STH_undine_anomaly.6.md) (`STH_undine_anomaly.6`)

## Flags set by this event

`undine_twisted_event_fired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
