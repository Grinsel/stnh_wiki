# Latrunculo

- **Type:** Event
- **ID:** `STH_romulan_flavour.1002`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1002](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** Latrunculo (text key `STH_romulan_flavour.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_latrunculo1` ([image](https://www.stnewhorizons.org/pictures/latrunculo1.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

\[From.GetName\] has won a hard fought victory over \[From.GetHerHis\] Latrunculo opponent \[FromFrom.GetName\].

While the match started somewhat lethargically, several inspired maneuvers of \[From.GetHerHis\] Praetor piece allowed \[From.GetName\] to isolate and subvert a large portion of \[FromFrom.GetName\]'s Decurions before they could finalise their battle formations.

While not entirely applicable outside of the game, the cunning displayed by \[From.GetName\] was well regarded by observers to the game.

## Trigger Conditions

The event can only fire if:

- The source exists

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_romulan_flavour.1001.a`

### Effects

- **The source:**
  - Gain trait: **Latrunculo Master**

## Triggered By (1)

Events that fire this event:

- [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1000.md) (`STH_romulan_flavour.1000`) - via option 1 "Fascinating."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_romulan_flavour.99`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.99.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.99`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.99.md)
- depth 1: [The Wait](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.100.md) (`STH_romulan_flavour.100`)
- depth 1: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1000.md) (`STH_romulan_flavour.1000`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1001.md) (`STH_romulan_flavour.1001`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1002.md) (`STH_romulan_flavour.1002`) <- **this event**
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1003.md) (`STH_romulan_flavour.1003`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1004.md) (`STH_romulan_flavour.1004`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
