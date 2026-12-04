# Cause and Effect

- **Type:** Event
- **ID:** `STH_cause_effect.5`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.5](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** Cause and Effect (text key `STH_cause_effect.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description

The \[cause_effect_ship.GetName\] is in dire straits, with the starboard warp nacelle having suffered extreme damage from an impact. As casualty reports flood in and the ship's systems start failing, The Commander orders all hands to escape pods as the Engineering chief tries desperately to shut down the warp engines. At that moment, the nacelle completely blows out, sending the \[cause_effect_ship.GetName\] into a helpless spin. The engine shutdown failed, ejection systems are offline, and a warp core breach is imminent. As a fire engulfs the bridge, \[cause_effect_leader.GetName\] orders all hands to abandon ship. Alas, it is too late, as the ship explodes, killing everybody aboard.

## Options (1)

1. The ship is destroyed.

## Option 1 of 1: The ship is destroyed.

Button text key: `STH_cause_effect.5.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.6](https://www.stnewhorizons.org/ai/events/STH_cause_effect.6.md)

### Triggers events

- [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.6.md) (`STH_cause_effect.6`)

## Triggered By (1)

Events that fire this event:

- [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`) - via option 1 "What is happening?"

## Triggers (1)

Events this event fires:

- [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.6.md) (`STH_cause_effect.6`) - from option 1

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`)
- depth 1: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.5.md) (`STH_cause_effect.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
