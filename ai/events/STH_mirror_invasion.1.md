# Unusual Radiation Surge

- **Type:** Event
- **ID:** `STH_mirror_invasion.1`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.1](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Unusual Radiation Surge (text key `STH_mirror_invasion.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:mirror_universe_portal_system_1`
- **Picture:** `sth_GFX_evt_MirrorUniverse1` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1.webp))
- **Source file:** `STH_mirror_invasion_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Sources within the \[mirror_universe_target.GetName\] report that a massive surge in zeta radiation has been detected localised around the \[mirror_universe_portal_system_1.GetName\] black hole.

Starfleet appears to be assembling a survey mission to the anomaly.

**Condition** (this text is used if):

- **Target "mirror universe portal system 1":**
  - Star flag *"terranInvasion"* is set

## Description variant 2 of 3

Sources within the \[mirror_universe_target.GetName\] report that a massive surge in zeta radiation has been detected localised around a newly emerged region of plasma storm activity designated the \[mirror_universe_portal_system_1.GetName\].

The \[mirror_universe_target.GetName\] appears to be assembling a survey mission to the anomaly.

**Condition** (this text is used if):

- **Target "mirror universe portal system 1":**
  - Star flag *"kcaInvasion"* is set

## Description variant 3 of 3

Sources within the \[mirror_universe_target.GetName\] report that a massive surge in zeta radiation has been detected localised around a newly emerged region of interspace activity designated the \[mirror_universe_portal_system_1.GetName\].

The \[mirror_universe_target.GetName\] appears to be assembling a survey mission to the anomaly.

**Condition** (this text is used if):

- **Target "mirror universe portal system 1":**
  - Star flag *"thoInvasion"* is set

## Trigger Conditions

The event can only fire if:

- Is a normal country

## Options (2)

1. This does not concern us.
2. Fascinating.

## Option 1 of 2: This does not concern us.

Button text key: `STH_mirror_invasion.1.a`

## Option 2 of 2: Fascinating.

Button text key: `STH_mirror_invasion.1.b`

## Triggered By (5)

Events that fire this event:

- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`) - via option 1 "Understood."
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (`STH_mirror_invasion.1000`) - via option 1 "Understood."
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1001.md) (`STH_mirror_invasion.1001`) - via option 1 "Understood."
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1002.md) (`STH_mirror_invasion.1002`) - via option 1 "Understood."
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1003.md) (`STH_mirror_invasion.1003`) - via option 1 "Understood."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (`STH_mirror_invasion.1000`)
- depth 10: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1.md) (`STH_mirror_invasion.1`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
