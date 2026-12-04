# STH_naval_museum.2013

- **Type:** Event
- **ID:** `STH_naval_museum.2013`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.2013](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.2013)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_naval_museum_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"ufp_message"*
- Set country flag *"drydock_fed_frigate_akula"*
- Set country flag *"drydock_fed_light_cruiser_curry_type"*
- Set country flag *"drydock_fed_explorer_miranda"*
- Set country flag *"drydock_fed_heavy_cruiser_constitution"*
- Set country flag *"drydock_fed_heavy_cruiser_proxima"*
- Set country flag *"drydock_fed_heavy_cruiser_shangri_la"*
- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - **Create Message:**
    - Type: MESSAGE TYPE RETIRED SHIP FED
    - Localization: The Akula class frigate has been marked for retirement. While Akula class vessels have served the fleet well for many years, the cost of maintaining the class has become prohibitive as newer designs have entered production.
    - `days = 30`
    - **Target:** event_target:ufp_message
  - **Create Message:**
    - Type: MESSAGE TYPE RETIRED SHIP FED
    - Localization: The Curry class light cruiser has been marked for retirement. Although the Curry class of vessels has served the fleet well for many years, the cost of maintaining them has become prohibitive, as we have run out of spare Excelsior hull modules with which to extend the vessels' hulls.
    - `days = 30`
    - **Target:** event_target:ufp_message
  - **Create Message:**
    - Type: MESSAGE TYPE RETIRED SHIP FED
    - Localization: The Miranda class explorer has been marked for retirement. While Miranda class vessels have served the fleet well for many years over numerous refits, the cost of maintaining the class has become prohibitive as newer designs have entered production.
    - `days = 30`
    - **Target:** event_target:ufp_message
  - **Create Message:**
    - Type: MESSAGE TYPE RETIRED SHIP FED
    - Localization: The Constitution class heavy cruiser has been marked for retirement. While Constitution class vessels have served the fleet with exemplary performance for many years, the cost of maintaining the class has become prohibitive as newer designs have entered production.
    - `days = 30`
    - **Target:** event_target:ufp_message
  - **Create Message:**
    - Type: MESSAGE TYPE RETIRED SHIP FED
    - Localization: The Proxima class heavy cruiser has been marked for retirement. While Proxima class vessels have served the fleet with exemplary performance for many years, the cost of maintaining the class has become prohibitive as newer designs have entered production.
    - `days = 30`
    - **Target:** event_target:ufp_message
  - **Create Message:**
    - Type: MESSAGE TYPE RETIRED SHIP FED
    - Localization: The Shangri-La class heavy cruiser has been marked for retirement. While Shangri-La class vessels have served the fleet with exemplary performance for many years, the cost of maintaining the class has become prohibitive as newer designs have entered production.
    - `days = 30`
    - **Target:** event_target:ufp_message
- **Give Technology:**
  - Tech: Dummy AI Tech
  - Message: **no**

## Triggered By (1)

Events that fire this event:

- [`STH_naval_museum.2000`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 24.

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
- depth 22: [`STH_naval_museum.2001`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2001.md)
- depth 23: [`STH_naval_museum.2000`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2000.md)
- depth 24: [`STH_naval_museum.2013`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.2013.md) <- **this event**

## Flags set by this event

`drydock_fed_explorer_miranda`, `drydock_fed_frigate_akula`, `drydock_fed_heavy_cruiser_constitution`, `drydock_fed_heavy_cruiser_proxima`, `drydock_fed_heavy_cruiser_shangri_la`, `drydock_fed_light_cruiser_curry_type`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
