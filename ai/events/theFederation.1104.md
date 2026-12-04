# theFederation.1104

- **Type:** Event
- **ID:** `theFederation.1104`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1104](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_mechanics_isu.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Is In Federation With: Root
    - **Not:** Is the same as The root scope
    - **Not:** Country flag *"considering_isu"* is set
  - Set country flag *"considering_isu"*
  - Trigger event [theFederation.1100](https://www.stnewhorizons.org/ai/events/theFederation.1100.md) after 14 days (random delay up to 7 days)
- **If the following is true:**
  - **For any country where:**
    - Is In Federation With: Root
    - **None of these:**
      - Country flag *"wants_isu"* is set
      - Country flag *"not_wants_isu"* is set
- **Then do:**
  - Trigger event [theFederation.1104](https://www.stnewhorizons.org/ai/events/theFederation.1104.md) after 28 days
- **Otherwise:**
  - Trigger event [theFederation.1110](https://www.stnewhorizons.org/ai/events/theFederation.1110.md)

## Triggered By (2)

Events that fire this event:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.3.md) (`theFederation.3`) - via option 2 "\[Root.Capital.GetName\] supports an \[Root.GetSpeciesName\]-dominated Union."
- [`theFederation.1104`](https://www.stnewhorizons.org/ai/events/theFederation.1104.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [The Interstellar Union](https://www.stnewhorizons.org/ai/events/theFederation.1100.md) (`theFederation.1100`) - from the event's own effects (not a specific option)
- [`theFederation.1104`](https://www.stnewhorizons.org/ai/events/theFederation.1104.md) - from the event's own effects (not a specific option)
- [The Interstellar Union](https://www.stnewhorizons.org/ai/events/theFederation.1110.md) (`theFederation.1110`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 17.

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
- depth 15: [`theFederation.999`](https://www.stnewhorizons.org/ai/events/theFederation.999.md)
- depth 16: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.3.md) (`theFederation.3`)
- depth 17: [`theFederation.1104`](https://www.stnewhorizons.org/ai/events/theFederation.1104.md) <- **this event**

## Flags set by this event

`considering_isu`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
