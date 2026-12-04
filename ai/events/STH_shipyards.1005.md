# STH_shipyards.1005

- **Type:** Event
- **ID:** `STH_shipyards.1005`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1005](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_naval_shipyards_events.txt`

## Trigger Conditions

The event can only fire if:

- Is an Earth story empire
- Years passed: more than 4
- **None of these:**
  - Country flag *"starfleet_utopia_planitia_available"* is set
  - Country flag *"starfleet_utopia_planitia"* is set
  - Country flag *"terran_utopia_planitia"* is set
  - Country flag *"confederation_utopia_planitia"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_shipyards.1006](https://www.stnewhorizons.org/ai/events/STH_shipyards.1006.md) after 600 days (random delay up to 100 days)

## Triggers (1)

Events this event fires:

- [Utopia Planitia Fleet Yards](https://www.stnewhorizons.org/ai/events/STH_shipyards.1006.md) (`STH_shipyards.1006`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_shipyards.1005`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1005.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_shipyards.1005`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1005.md) <- **this event**
- depth 1: [Utopia Planitia Fleet Yards](https://www.stnewhorizons.org/ai/events/STH_shipyards.1006.md) (`STH_shipyards.1006`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
