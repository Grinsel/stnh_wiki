# The final destruction

- **Type:** Event
- **ID:** `STH_cause_effect.17`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.17](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.17)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** The final destruction (text key `STH_cause_effect.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description

The delay in making the decision appears to have been a crucial factor in enforcing the time-loop, those few seconds must have been crucial in keeping the loop intact. This information comes too late for the two ships locked in the tragic loop. The second ship unable to stop ploughs straight into \[cause_effect_ship.GetName\] causing devastating damage, with the starboard warp nacelle suffering extreme damage from an impact. As casualty reports flood in and the ship's systems start failing, The Commander orders all hands to escape pods as the Engineering chief tries desperately to shut down the warp engines. At that moment, the nacelle completely blows out, sending the \[cause_effect_ship.GetName\] into a helpless spin. The engine shutdown failed, ejection systems are offline, and a warp core breach is imminent. As a fire engulfs the bridge, \[cause_effect_leader.GetName\] orders all hands to abandon ship. Alas, it is too late, as the ship explodes, killing everybody aboard. The loop is broken, but both ships were destroyed in the process a tragic loss of two ships.

## Options (1)

1. All that for nothing.

## Option 1 of 1: All that for nothing.

Button text key: `STH_cause_effect.17.a`

### Effects

- Destroy Ship: THIS
- **The owner:**
  - Small Fixed Unity Cost: **yes**

## Triggered By (2)

Events that fire this event:

- [The law of three](https://www.stnewhorizons.org/ai/events/STH_cause_effect.14.md) (`STH_cause_effect.14`) - via option 1 "Blow the shuttle bay doors.", option 2 "Blow the shuttle bay doors.", option 3 "The tractor beam has never failed us.", option 4 "Full reverse has to be the answer."
- [STH_cause_effect.20.name](https://www.stnewhorizons.org/ai/events/STH_cause_effect.20.md) (`STH_cause_effect.20`) - via option 1 "Full Reverse.", option 2 "Listen to the commander.", option 3 "Use the tractor beam."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`)
- depth 1: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.5.md) (`STH_cause_effect.5`)
- depth 2: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.6.md) (`STH_cause_effect.6`)
- depth 3: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.7.md) (`STH_cause_effect.7`)
- depth 4: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.8.md) (`STH_cause_effect.8`)
- depth 5: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.9.md) (`STH_cause_effect.9`)
- depth 6: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.10.md) (`STH_cause_effect.10`)
- depth 7: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.11.md) (`STH_cause_effect.11`)
- depth 8: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.12.md) (`STH_cause_effect.12`)
- depth 9: [The law of three](https://www.stnewhorizons.org/ai/events/STH_cause_effect.14.md) (`STH_cause_effect.14`)
- depth 10: [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md) (`STH_cause_effect.17`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
