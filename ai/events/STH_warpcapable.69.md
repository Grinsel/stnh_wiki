# STH_warpcapable.69

- **Type:** Event
- **ID:** `STH_warpcapable.69`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.69](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.69)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_warp_capable_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 212
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 60
- Is player-controlled
- Target "brekkian alliance" exists
- Target "ornaran society" exists
- **Any one of:**
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"breen_confederacy"* is set
  - Country flag *"tzenkethi_coalition"* is set
  - Country flag *"cardassian_union"* is set
  - Country flag *"tholian_assembly"* is set
  - Country flag *"ferengi_alliance"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"warpcapable_ornaran_start"*
- Trigger event [STH_warpcapable.62](https://www.stnewhorizons.org/ai/events/STH_warpcapable.62.md) after 60 days (random delay up to 20 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.62.md) (`STH_warpcapable.62`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)
- depth 11: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`)
- depth 12: [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`)
- depth 13: [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.62.md) (`STH_warpcapable.62`)
- depth 14: [`STH_warpcapable.69`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.69.md) <- **this event**

## Flags set by this event

`warpcapable_ornaran_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
