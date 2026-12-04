# Anomalous Readings

- **Type:** Event
- **ID:** `STH_dominion_flavour.2002`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2002](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Anomalous Readings (text key `STH_dominion_flavour.2002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_jemHadarFighter2` ([image](https://www.stnewhorizons.org/pictures/jemHadarFighter2.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

Sensors indicate a vessel of \[From.GetName\] design appears to have crashed landed on the planet \[FromFrom.GetName\] in the \[FromFromFrom.GetName\] system.

While risky, the rewards for recovering the vessel could be significant. A full survey team will be needed to identify the exact crash site.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_dominion_flavour.2002.a`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_dominion_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2000.md)
- depth 1: [Missing Ship](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2001.md) (`STH_dominion_flavour.2001`)
- depth 1: [Anomalous Readings](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2002.md) (`STH_dominion_flavour.2002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
