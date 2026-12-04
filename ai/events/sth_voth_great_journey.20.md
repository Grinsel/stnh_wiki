# sth_voth_great_journey.20

- **Type:** Event
- **ID:** `sth_voth_great_journey.20`
- **Listed in:** [Events > sth_voth_great_journey](https://www.stnewhorizons.org/ai/events/groups/sth-voth-great-journey.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.20](https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_great_journey` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_voth_nomad_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Nomads Dlc: **yes**
- Country flag *"voth_theocracy"* is set
- Is Nomadic: **no**
- **Not:** Has origin **The Great Journey**
- **Not:** Country flag *"sth_voth_hybrid_conversion_done"* is set
- The capital planet exists
- **The capital planet:**
  - Is a colony

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "VOTH DEBUG: player selected hybrid Voth conversion from sth_start.1001"*
- Set country flag *"sth_voth_hybrid_conversion_done"*
- Set country flag *"voth_theocracy_nomad"*
- Set Graphical Culture: Voth 01
- Set Origin: The Great Journey
- **Set Country As Nomad Effect:**
  - IS NOMAD: **yes**
- Set Resource Converter: Nomadic Operational Reserves
- Trigger event [nomads.25](https://www.stnewhorizons.org/ai/events/nomads.25.md)
- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - Stnh Make Sleeping Giant: **yes**
  - Give Fallen Empire Techs Effect: **yes**
  - Set Fallen Starting Resources: **yes**
- Add Appropriate Start Techs: **yes**
- Give Voth Advanced Start Techs Effect: **yes**
- **Give Technology:**
  - Tech: Warp Travel
  - Message: **no**
- **Give Technology:**
  - Tech: Scientific Arkships
  - Message: **no**
- **Give Technology:**
  - Tech: Civilian Arkships
  - Message: **no**
- **Give Technology:**
  - Tech: Waystations
  - Message: **no**
- Ensure Voth Great Journey Arkship Tech Access Effect: **yes**
- Gain Energy Credits +10000, Minerals +10000, Food +10000, Alloys +5000, Supplies +5000, Unity +5000, Influence +300, Trained Officers +2500, Dilithium +750
- Ensure Voth Nomad Species Rights: **yes**
- Trigger event [sth_voth_great_journey.11](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.11.md)
- Trigger event [sth_voth_great_journey.1](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.1.md) after 1 days
- Trigger event [sth_voth_great_journey.10](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.10.md) after 2 days
- Trigger event [sth_voth_great_journey.13](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.13.md) after 90 days
- *Log: "VOTH DEBUG: hybrid Voth conversion scheduled arkship follow-up"*

## Triggers (5)

Events this event fires:

- [`nomads.25`](https://www.stnewhorizons.org/ai/events/nomads.25.md) - from the event's own effects (not a specific option)
- [`sth_voth_great_journey.1`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.1.md) - from the event's own effects (not a specific option)
- [`sth_voth_great_journey.10`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.10.md) - from the event's own effects (not a specific option)
- [`sth_voth_great_journey.11`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.11.md) - from the event's own effects (not a specific option)
- [`sth_voth_great_journey.13`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.13.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [`sth_voth_great_journey.19`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.19.md)
- depth 11: [`nomads.25`](https://www.stnewhorizons.org/ai/events/nomads.25.md)
- depth 12: [`sth_voth_great_journey.20`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.20.md) <- **this event**

## Flags set by this event

`sth_voth_hybrid_conversion_done`, `voth_theocracy_nomad`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
