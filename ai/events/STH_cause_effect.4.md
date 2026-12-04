# Cause and Effect

- **Type:** Event
- **ID:** `STH_cause_effect.4`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.4](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** Cause and Effect (text key `STH_cause_effect.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_blackHole` ([image](https://www.stnewhorizons.org/pictures/blackHole.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description

The following morning, the senior staff are briefing each other on the vast undertaking of charting the anomaly in the observation lounge. As they are about to return to duty, the Doctor reports the voices that she heard the previous night. The other staff are curious about her report and they are interrupted when a call from the bridge reports from the bridge indicate unusual sensor readings in the vicinity of the Ship. The Captain orders the helmsman to back the ship away slowly but can't as the maneuvering thrusters fail to respond. The distortion begins to fluctuate and power levels drop.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Set leader flag *"cause_effect_leader"*
  - Remember this globally as target *"cause_effect_leader"*
- Set ship flag *"cause_effect_ship"*
- Remember this globally as target *"cause_effect_ship"*

## Options (1)

1. What is happening?

## Option 1 of 1: What is happening?

Button text key: `STH_cause_effect.4.a`

### Effects

- **The owner:**
  - **Add Stored Research:**
    - Type: Physics
    - `amount = 50`
- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.5](https://www.stnewhorizons.org/ai/events/STH_cause_effect.5.md)
  - **The owner:**
    - Set country flag *"STH_CauseAndEffect_flag"*

### Triggers events

- [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.5.md) (`STH_cause_effect.5`)

### Flags set

`STH_CauseAndEffect_flag`

## Triggers (1)

Events this event fires:

- [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.5.md) (`STH_cause_effect.5`) - from option 1

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`) <- **this event**
- depth 1: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.5.md) (`STH_cause_effect.5`)
- depth 2: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.6.md) (`STH_cause_effect.6`)
- depth 3: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.7.md) (`STH_cause_effect.7`)
- depth 4: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.8.md) (`STH_cause_effect.8`)
- depth 5: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.9.md) (`STH_cause_effect.9`)
- depth 6: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.10.md) (`STH_cause_effect.10`)
- depth 7: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.11.md) (`STH_cause_effect.11`)
- depth 7: [The Final Loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.13.md) (`STH_cause_effect.13`)
- depth 8: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.12.md) (`STH_cause_effect.12`)
- depth 9: [The law of three](https://www.stnewhorizons.org/ai/events/STH_cause_effect.14.md) (`STH_cause_effect.14`)
- depth 9: [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.18.md) (`STH_cause_effect.18`)
- depth 10: [Back to the future](https://www.stnewhorizons.org/ai/events/STH_cause_effect.15.md) (`STH_cause_effect.15`)
- depth 10: [Free from the loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.16.md) (`STH_cause_effect.16`)
- depth 10: [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md) (`STH_cause_effect.17`)
- depth 10: [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.19.md) (`STH_cause_effect.19`)
- depth 11: [STH_cause_effect.20.name](https://www.stnewhorizons.org/ai/events/STH_cause_effect.20.md) (`STH_cause_effect.20`)

## Flags set by this event

`cause_effect_leader`, `cause_effect_ship`, `STH_CauseAndEffect_flag`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
