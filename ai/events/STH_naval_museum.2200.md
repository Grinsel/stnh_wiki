# STH_naval_museum.2200

- **Type:** Event
- **ID:** `STH_naval_museum.2200`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.2200](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.2200)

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

- Years passed: more than 1
- Romulan Graphical Culture: **yes**
- **None of these:**
  - Country type is **Pirate**
  - Country type is **Enclave**
  - Country type is **Agency**
- **Any one of:**
  - Last Increased Tech: Advanced Warbird Prototype
  - Last Increased Tech: Advanced Interceptor Prototype
  - Last Increased Tech: Advanced Starbird Prototype
  - Last Increased Tech: Battleship Blueprints
  - Last Increased Tech: Advanced Romulan Ship Design
  - Last Increased Tech: Heavy Bird-of-Prey Design
  - Last Increased Tech: The D'Deridex Project
  - Last Increased Tech: Reman Design Principles Incorporation
  - Last Increased Tech: Ultimate Interceptor Design
  - Last Increased Tech: Ultimate Warbird Design

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Last Increased Tech: Advanced Warbird Prototype
- **Then do:**
  - Set country flag *"temp_drydock_rom_warbird_tellus"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_rom_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2201](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2201.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2201](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2201.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Advanced Interceptor Prototype
- **Then do:**
  - Set country flag *"temp_drydock_rom_interceptor_tvaro"* (1 days)
  - Set country flag *"temp_drydock_rom_interceptor_arrenhe"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_rom_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2202](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2202.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2202](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2202.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Advanced Starbird Prototype
- **Then do:**
  - Set country flag *"temp_drydock_rom_bop_rea"* (1 days)
  - Set country flag *"temp_drydock_rom_starbird_tshen"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_rom_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2203](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2203.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2203](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2203.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Battleship Blueprints
- **Then do:**
  - Set country flag *"temp_drydock_rom_warbird_stasek"* (1 days)
  - Set country flag *"temp_drydock_rom_battleship_praetor"* (1 days)
  - Set country flag *"temp_drydock_rom_battleship_gallant"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_rom_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2204](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2204.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2204](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2204.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Advanced Romulan Ship Design
- **Then do:**
  - Set country flag *"temp_drydock_rom_warbird_sharien"* (1 days)
  - Set country flag *"temp_drydock_rom_starbird_debrune"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_rom_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2205](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2205.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2205](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2205.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Heavy Bird-of-Prey Design
- **Then do:**
  - Set country flag *"temp_drydock_rom_interceptor_tliss"* (1 days)
  - Set country flag *"temp_drydock_rom_bop_stanet"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_rom_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2206](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2206.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2206](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2206.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: The D'Deridex Project
- **Then do:**
  - Set country flag *"temp_drydock_rom_battleship_pontilus"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_rom_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2207](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2207.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2207](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2207.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Reman Design Principles Incorporation
- **Then do:**
  - Set country flag *"temp_drydock_rom_bop_jorek"* (1 days)
  - Set country flag *"temp_drydock_rom_shrike_cruiser_decius"* (1 days)
  - Set country flag *"temp_drydock_rom_warbird_kanassarum"* (1 days)
  - Set country flag *"temp_drydock_rom_starbird_valkis"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_rom_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2208](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2208.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2208](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2208.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Ultimate Interceptor Design
- **Then do:**
  - Set country flag *"temp_drydock_rom_interceptor_tmara"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_rom_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2209](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2209.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2209](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2209.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Ultimate Warbird Design
- **Then do:**
  - Set country flag *"temp_drydock_rom_warbird_valdore"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_rom_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2210](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2210.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2210](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2210.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggers (10)

Events this event fires:

- [`STH_naval_museum.2201`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2201.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2202`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2202.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2203`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2203.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2204`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2204.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2205`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2205.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2206`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2206.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2207`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2207.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2208`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2208.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2209`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2209.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2210`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2210.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 23.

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
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- depth 11: [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md)
- depth 12: [`STH_babel.31`](https://www.stnewhorizons.org/ai/events/STH_babel.31.md)
- depth 13: [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md)
- depth 14: [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`)
- depth 15: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`)
- depth 16: [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md)
- depth 17: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.10.md) (`theFederation.10`)
- depth 18: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.6.md) (`theFederation.6`)
- depth 19: [Federation? Whoop-ti-doo!](https://www.stnewhorizons.org/ai/events/sth_q_events.6000.md) (`sth_q_events.6000`)
- depth 20: [Oh, come now...](https://www.stnewhorizons.org/ai/events/sth_q_events.11.md) (`sth_q_events.11`)
- depth 21: [Retiring ships](https://www.stnewhorizons.org/ai/events/sth_q_events.6020.md) (`sth_q_events.6020`)
- depth 22: [`STH_naval_museum.2201`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2201.md)
- depth 23: [`STH_naval_museum.2200`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2200.md) <- **this event**

## Flags set by this event

`temp_drydock_rom_battleship_gallant`, `temp_drydock_rom_battleship_pontilus`, `temp_drydock_rom_battleship_praetor`, `temp_drydock_rom_bop_jorek`, `temp_drydock_rom_bop_rea`, `temp_drydock_rom_bop_stanet`, `temp_drydock_rom_interceptor_arrenhe`, `temp_drydock_rom_interceptor_tliss`, `temp_drydock_rom_interceptor_tmara`, `temp_drydock_rom_interceptor_tvaro`, `temp_drydock_rom_shrike_cruiser_decius`, `temp_drydock_rom_starbird_debrune`, `temp_drydock_rom_starbird_tshen`, `temp_drydock_rom_starbird_valkis`, `temp_drydock_rom_warbird_kanassarum`, `temp_drydock_rom_warbird_sharien`, `temp_drydock_rom_warbird_stasek`, `temp_drydock_rom_warbird_tellus`, `temp_drydock_rom_warbird_valdore`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
