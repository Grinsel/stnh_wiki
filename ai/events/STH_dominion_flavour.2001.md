# Missing Ship

- **Type:** Event
- **ID:** `STH_dominion_flavour.2001`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2001](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Missing Ship (text key `STH_dominion_flavour.2001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_jemHadarFighter2` ([image](https://www.stnewhorizons.org/pictures/jemHadarFighter2.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

A warship carrying a Founder has gone missing in warp.

While the exact status of the vessel is unknown, scans of its subspace wake indicates it may have suffered an engine malfunction. Vector analysis suggests an 84% chance that the ship passed through the \[FromFrom.GetName\] system.

## Options (1)

1. We must recover the Founder!

## Option 1 of 1: We must recover the Founder!

Button text key: `STH_dominion_flavour.2001.a`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_dominion_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2000.md)
- depth 1: [Missing Ship](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2001.md) (`STH_dominion_flavour.2001`) <- **this event**
- depth 1: [Anomalous Readings](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2002.md) (`STH_dominion_flavour.2002`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
