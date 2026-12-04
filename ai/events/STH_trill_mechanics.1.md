# STH_trill_mechanics.1

- **Type:** Event
- **ID:** `STH_trill_mechanics.1`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.1](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_trill_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"trill_republic"* is set
- **Not:** Country flag *"trill_symbiosis_commission_formed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Ensure Symbionts Exist: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"trill_republic"* is set
  - Trigger event [STH_trill_mechanics.2](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.2.md) after 180 days (random delay up to 20 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Trill Symbiosis](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.2.md) (`STH_trill_mechanics.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 9: [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`)
- depth 10: [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.11.md) (`STH_trill_mechanics.11`)
- depth 11: [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.10.md) (`STH_trill_mechanics.10`)
- depth 12: [Trill Symbiosis](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.2.md) (`STH_trill_mechanics.2`)
- depth 13: [`STH_trill_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.1.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
