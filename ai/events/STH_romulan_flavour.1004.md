# Latrunculo

- **Type:** Event
- **ID:** `STH_romulan_flavour.1004`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1004](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** Latrunculo (text key `STH_romulan_flavour.1004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_latrunculo1` ([image](https://www.stnewhorizons.org/pictures/latrunculo1.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

\[From.GetName\] and \[From.GetHerHis\] Latrunculo opponent \[FromFrom.GetName\] have found their game languish in a stalemate.

While the match started with a degree of energy on both sides, effective defences built around conservative uses of each player's Equitoriam pieces soon slowed the pace to a crawl. Ultimately the turn limit passed with \[FromFrom.GetName\] earning a slim notional victory.

Several observers commented that the game was one of the least inspired they've seen in recent years.

## Trigger Conditions

The event can only fire if:

- The source exists

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_romulan_flavour.1004.a`

### Effects

- **The source:**
  - +250 Add Experience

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
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1002.md) (`STH_romulan_flavour.1002`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1003.md) (`STH_romulan_flavour.1003`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1004.md) (`STH_romulan_flavour.1004`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
