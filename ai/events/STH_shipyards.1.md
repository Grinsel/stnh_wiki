# STH_shipyards.1

- **Type:** Event
- **ID:** `STH_shipyards.1`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_naval_shipyards_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Country type is **Shipyard**
  - **Not:** Country type is **Great House**
  - Country flag *"starfleet_utopia_planetia_country_for:@Root"* is set OR Country flag *"imperial_utopia_planetia_country_for:@Root"* is set OR Country flag *"confederation_utopia_planetia_country_for:@Root"* is set OR Country flag *"kdf_imperial_master_yards_country_for:@Root"* is set OR Country flag *"rom_praetorian_shipyards_country_for:@Root"* is set
- **None of these:**
  - Country flag *"naval_shipyards_diplomacy_engaged"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source:**
    - Country flag *"starfleet_utopia_planetia_country"* is set OR Country flag *"terran_utopia_shipyards_country"* is set OR Country flag *"confederation_utopia_shipyards_country"* is set
- **Then do:**
  - Trigger event [STH_shipyards.10](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md)
- **Otherwise, if:**
  - **The source:**
    - Country flag *"kdf_imperial_master_yards_country"* is set
  - Country flag *"klingon_empire"* is set OR Country flag *"klingon_cardassian_alliance"* is set
- **Then do:**
  - Trigger event [STH_shipyards.4000](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md)
- **Otherwise, if:**
  - **The source:**
    - Country flag *"rom_praetorian_shipyards_country"* is set
  - Country flag *"romulan_star_empire"* is set
- **Then do:**
  - Trigger event [STH_shipyards.5000](https://www.stnewhorizons.org/ai/events/STH_shipyards.5000.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_custom_diplomacy`

## Triggers (3)

Events this event fires:

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - from the event's own effects (not a specific option)
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md) (`STH_shipyards.4000`) - from the event's own effects (not a specific option)
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.5000.md) (`STH_shipyards.5000`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [`STH_shipyards.1`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
