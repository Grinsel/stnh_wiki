# STH_naval_museum.1

- **Type:** Event
- **ID:** `STH_naval_museum.1`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_naval_museum_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Country type is **Naval Museum**
  - Country flag *"naval_museum_country_for:@Root"* is set
- **None of these:**
  - Country flag *"naval_museum_diplomacy_engaged"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source:**
    - Country flag *"starfleet_naval_museum_country"* is set OR Country flag *"terran_naval_museum_country"* is set OR Country flag *"confederation_naval_museum_country"* is set
- **Then do:**
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
- **Otherwise, if:**
  - **The source:**
    - Country flag *"klingon_war_museum_country"* is set
- **Then do:**
  - Trigger event [STH_naval_museum.1100](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md)
- **Otherwise, if:**
  - **The source:**
    - Country flag *"praetorian_naval_museum_country"* is set
- **Then do:**
  - Trigger event [STH_naval_museum.1200](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_custom_diplomacy`

## Triggers (3)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from the event's own effects (not a specific option)
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`) - from the event's own effects (not a specific option)
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)
- depth 10: [`STH_naval_museum.1`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
