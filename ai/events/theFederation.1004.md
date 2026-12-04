# theFederation.1004

- **Type:** Event
- **ID:** `theFederation.1004`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1004](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Is In Federation With: Root
    - **Not:** Is the same as The root scope
    - **Not:** Country flag *"considering_federation"* is set
  - Set country flag *"considering_federation"*
  - Trigger event [theFederation.1000](https://www.stnewhorizons.org/ai/events/theFederation.1000.md) after 14 days (random delay up to 7 days)
- **If the following is true:**
  - **For any country where:**
    - Is In Federation With: Root
    - **None of these:**
      - Country flag *"wants_federation"* is set
      - Country flag *"not_wants_federation"* is set
- **Then do:**
  - Trigger event [theFederation.1004](https://www.stnewhorizons.org/ai/events/theFederation.1004.md) after 28 days
- **Otherwise:**
  - **If the following is true:**
    - Is United Earth Ufp: **yes**
  - **Then do:**
    - Trigger event [theFederation.5](https://www.stnewhorizons.org/ai/events/theFederation.5.md)
  - **If the following is true:**
    - Is a Vulcan story empire
  - **Then do:**
    - Trigger event [theFederation.9](https://www.stnewhorizons.org/ai/events/theFederation.9.md)
  - **If the following is true:**
    - Country flag *"andorian_empire"* is set
  - **Then do:**
    - Trigger event [theFederation.10](https://www.stnewhorizons.org/ai/events/theFederation.10.md)
  - **If the following is true:**
    - Country flag *"tellarian_technocracy"* is set
  - **Then do:**
    - Trigger event [theFederation.11](https://www.stnewhorizons.org/ai/events/theFederation.11.md)

## Triggered By (5)

Events that fire this event:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`) - via option 1 "Unity is in Earth's interests."
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.2.md) (`theFederation.2`) - via option 1 "It is logical to unite."
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.3.md) (`theFederation.3`) - via option 1 "\[Root.Capital.GetName\] supports a Federation of equals."
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.4.md) (`theFederation.4`) - via option 1 "Unity is in Tellar's interests."
- [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md) - via its own effects (not a specific option)

## Triggers (6)

Events this event fires:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.5.md) (`theFederation.5`) - from the event's own effects (not a specific option)
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.9.md) (`theFederation.9`) - from the event's own effects (not a specific option)
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.10.md) (`theFederation.10`) - from the event's own effects (not a specific option)
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.11.md) (`theFederation.11`) - from the event's own effects (not a specific option)
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1000.md) (`theFederation.1000`) - from the event's own effects (not a specific option)
- [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md) - from the event's own effects (not a specific option)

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
- depth 16: [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md) <- **this event**

## Flags set by this event

`considering_federation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
