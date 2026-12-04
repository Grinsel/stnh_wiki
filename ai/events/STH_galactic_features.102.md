# Starship Lost

- **Type:** Event
- **ID:** `STH_galactic_features.102`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.102](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Starship Lost (text key `STH_galactic_features.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_altamid_1` ([image](https://www.stnewhorizons.org/pictures/altamid1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Contact with the USS Franklin has been lost while at warp between systems. Scans of the area revealed no sign of the ship, Captain \[altamidLeader.GetName\] or \[altamidLeader.GetHerHis\] crew.

**Condition** (this text is used if):

- **Not:** Country flag *"terran_empire"* is set

## Description variant 2 of 2

Contact with the ISS Franklin has been lost while at warp between systems. Scans of the area revealed no sign of the ship, Captain \[altamidLeader.GetName\] or \[altamidLeader.GetHerHis\] crew.

**Condition** (this text is used if):

- Country flag *"terran_empire"* is set

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_galactic_features.102.a`

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_features.100`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_galactic_features.100`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.100`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.100.md)
- depth 1: [Starship Lost](https://www.stnewhorizons.org/ai/events/STH_galactic_features.102.md) (`STH_galactic_features.102`) <- **this event**
- depth 1: [`STH_galactic_features.103`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.103.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
