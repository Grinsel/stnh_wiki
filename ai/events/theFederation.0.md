# theFederation.0

- **Type:** Event
- **ID:** `theFederation.0`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.0](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.0)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- Global flag *"federation_formation_kick_off"* is set
- **None of these:**
  - Country flag *"united_federation_of_planets"* is set
  - Global flag *"federation_in_progress"* is set
- **None of the following:**
  - **For any country where:**
    - Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is an Earth story empire
    - Country flag *"earth_ufp_kick_off"* is set
  - Trigger event [theFederation.1](https://www.stnewhorizons.org/ai/events/theFederation.1.md) after 50 days
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
    - Country flag *"vulcan_ufp_kick_off"* is set
  - Trigger event [theFederation.2](https://www.stnewhorizons.org/ai/events/theFederation.2.md) after 50 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
    - Country flag *"andor_ufp_kick_off"* is set
  - Trigger event [theFederation.3](https://www.stnewhorizons.org/ai/events/theFederation.3.md) after 50 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"tellarian_technocracy"* is set
    - Country flag *"tellar_ufp_kick_off"* is set
  - Trigger event [theFederation.4](https://www.stnewhorizons.org/ai/events/theFederation.4.md) after 50 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (4)

Events this event fires:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`) - from the event's own effects (not a specific option)
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.2.md) (`theFederation.2`) - from the event's own effects (not a specific option)
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.3.md) (`theFederation.3`) - from the event's own effects (not a specific option)
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.4.md) (`theFederation.4`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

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
- depth 16: [`theFederation.0`](https://www.stnewhorizons.org/ai/events/theFederation.0.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
