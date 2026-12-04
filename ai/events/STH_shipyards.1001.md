# Utopia Planitia Fleet Yards

- **Type:** Event
- **ID:** `STH_shipyards.1001`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1001](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Utopia Planitia Fleet Yards (text key `STH_shipyards.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The Starfleet Advanced Starship Design Bureau have advised us that a new ship design is available to construct at the Utopia Planitia Fleet Yards.

## Trigger Conditions

The event can only fire if:

- Is an Earth story empire

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [`STH_shipyards.1000`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_shipyards.1000`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_shipyards.1000`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1000.md)
- depth 1: [Utopia Planitia Fleet Yards](https://www.stnewhorizons.org/ai/events/STH_shipyards.1001.md) (`STH_shipyards.1001`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
