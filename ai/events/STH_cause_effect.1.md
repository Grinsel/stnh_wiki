# Cause and Effect

- **Type:** Event
- **ID:** `STH_cause_effect.1`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.1](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** Cause and Effect (text key `STH_cause_effect.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description

Our long range scans have picked up a localised distortion within the space time continuum, something of this magnitude warrants further investigation. We should dispatch a ship to investigate as soon as we can.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Not:** Country flag *"sth_cause_effect_flag"* is set
- Is Earth Or Ufp Story Empire: OR Graphical Culture: In Federation OR Graphical Culture: Terran OR Graphical Culture: Confederation
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 215
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 65

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_cause_effect_flag"*

## Options (2)

1. Send a Ship.
2. We have no time for this.

## Option 1 of 2: Send a Ship.

Button text key: `STH_cause_effect.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.2](https://www.stnewhorizons.org/ai/events/STH_cause_effect.2.md)

### Triggers events

- [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.2.md) (`STH_cause_effect.2`)

## Option 2 of 2: We have no time for this.

Button text key: `STH_cause_effect.1.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.3](https://www.stnewhorizons.org/ai/events/STH_cause_effect.3.md)

### Triggers events

- [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.3.md) (`STH_cause_effect.3`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [`STH_cause_effect.100`](https://www.stnewhorizons.org/ai/events/STH_cause_effect.100.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.2.md) (`STH_cause_effect.2`) - from option 1
- [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.3.md) (`STH_cause_effect.3`) - from option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_cause_effect.100`](https://www.stnewhorizons.org/ai/events/STH_cause_effect.100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_cause_effect.100`](https://www.stnewhorizons.org/ai/events/STH_cause_effect.100.md)
- depth 1: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.1.md) (`STH_cause_effect.1`) <- **this event**
- depth 2: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.2.md) (`STH_cause_effect.2`)
- depth 2: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.3.md) (`STH_cause_effect.3`)

## Flags set by this event

`sth_cause_effect_flag`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
