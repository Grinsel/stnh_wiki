# STH_naval_museum.2100

- **Type:** Event
- **ID:** `STH_naval_museum.2100`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.2100](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.2100)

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
- Klingon Graphical Culture: **yes**
- **None of these:**
  - Country type is **Pirate**
  - Country type is **Enclave**
  - Country type is **Agency**
- **Any one of:**
  - Last Increased Tech: Raider Blueprints
  - Last Increased Tech: The D5 Project
  - Last Increased Tech: Battlecruiser Blueprints
  - Last Increased Tech: Advanced Battlecruiser Prototype
  - Last Increased Tech: Next Generation Rapid Deployment Gunboat
  - Last Increased Tech: Warship Blueprints
  - Last Increased Tech: Advanced Raider Prototype
  - Last Increased Tech: The Vor'Cha Project
  - Last Increased Tech: The Negh'Var Project
  - Last Increased Tech: Ultimate Raptor Design

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Last Increased Tech: Raider Blueprints
- **Then do:**
  - Set country flag *"temp_drydock_kdf_bop_borghel"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2101](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2101.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2101](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2101.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: The D5 Project
- **Then do:**
  - Set country flag *"temp_drydock_kdf_raptor_somraw"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2102](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2102.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2102](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2102.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Battlecruiser Blueprints
- **Then do:**
  - Set country flag *"temp_drydock_kdf_raptor_d5"* (1 days)
  - Set country flag *"temp_drydock_kdf_bop_blasrika"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2103](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2103.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2103](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2103.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Advanced Battlecruiser Prototype
- **Then do:**
  - Set country flag *"temp_drydock_kdf_battlecruiser_d7"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2104](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2104.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2104](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2104.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Next Generation Rapid Deployment Gunboat
- **Then do:**
  - Set country flag *"temp_drydock_kdf_bop_homcha"* (1 days)
  - Set country flag *"temp_drydock_kdf_gunboat_borghel_a"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2105](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2105.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2105](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2105.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Warship Blueprints
- **Then do:**
  - Set country flag *"temp_drydock_kdf_battlecruiser_ktinga"* (1 days)
  - Set country flag *"temp_drydock_kdf_raptor_jev"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2106](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2106.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2106](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2106.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: The Vor'Cha Project
- **Then do:**
  - Set country flag *"temp_drydock_kdf_battlecruiser_norgh"* (1 days)
  - Set country flag *"temp_drydock_kdf_strike_ship_grethor"* (1 days)
  - Set country flag *"temp_drydock_kdf_warship_roj"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2107](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2107.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2107](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2107.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: The Negh'Var Project
- **Then do:**
  - Set country flag *"temp_drydock_kdf_bop_brel"* (1 days)
  - Set country flag *"temp_drydock_kdf_warship_kvek"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2108](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2108.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2108](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2108.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Ultimate Raptor Design
- **Then do:**
  - Set country flag *"temp_drydock_kdf_raptor_hegh"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2109](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2109.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2109](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2109.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Advanced Raider Prototype
- **Then do:**
  - Set country flag *"temp_drydock_kdf_raider_d6"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2110](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2110.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2110](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2110.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Battlecruiser Blueprints
- **Then do:**
  - Set country flag *"temp_drydock_kdf_raptor_qoj"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2111](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2111.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2111](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2111.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Advanced Raider Prototype
- **Then do:**
  - Set country flag *"temp_drydock_kdf_raider_klalath"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2112](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2112.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2112](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2112.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Advanced Raider Prototype
- **Then do:**
  - Set country flag *"temp_drydock_kdf_raider_sech"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2113](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2113.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2113](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2113.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Advanced Battlecruiser Prototype
- **Then do:**
  - Set country flag *"temp_drydock_kdf_battlecruiser_jach"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2114](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2114.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2114](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2114.md) after 1 days
- **If the following is true:**
  - Last Increased Tech: Warship Blueprints
- **Then do:**
  - Set country flag *"temp_drydock_kdf_warship_jejha"* (1 days)
  - **If the following is true:**
    - Country flag *"switched_to_kdf_gfx_culture"* is set
  - **Then do:**
    - Trigger event [STH_naval_museum.2115](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2115.md)
  - **Otherwise:**
    - Trigger event [STH_naval_museum.2115](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2115.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggers (15)

Events this event fires:

- [`STH_naval_museum.2101`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2101.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2102`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2102.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2103`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2103.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2104`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2104.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2105`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2105.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2106`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2106.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2107`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2107.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2108`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2108.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2109`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2109.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2110`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2110.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2111`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2111.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2112`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2112.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2113`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2113.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2114`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2114.md) - from the event's own effects (not a specific option)
- [`STH_naval_museum.2115`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2115.md) - from the event's own effects (not a specific option)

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
- depth 22: [`STH_naval_museum.2101`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2101.md)
- depth 23: [`STH_naval_museum.2100`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2100.md) <- **this event**

## Flags set by this event

`temp_drydock_kdf_battlecruiser_d7`, `temp_drydock_kdf_battlecruiser_jach`, `temp_drydock_kdf_battlecruiser_ktinga`, `temp_drydock_kdf_battlecruiser_norgh`, `temp_drydock_kdf_bop_blasrika`, `temp_drydock_kdf_bop_borghel`, `temp_drydock_kdf_bop_brel`, `temp_drydock_kdf_bop_homcha`, `temp_drydock_kdf_gunboat_borghel_a`, `temp_drydock_kdf_raider_d6`, `temp_drydock_kdf_raider_klalath`, `temp_drydock_kdf_raider_sech`, `temp_drydock_kdf_raptor_d5`, `temp_drydock_kdf_raptor_hegh`, `temp_drydock_kdf_raptor_jev`, `temp_drydock_kdf_raptor_qoj`, `temp_drydock_kdf_raptor_somraw`, `temp_drydock_kdf_strike_ship_grethor`, `temp_drydock_kdf_warship_jejha`, `temp_drydock_kdf_warship_kvek`, `temp_drydock_kdf_warship_roj`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
