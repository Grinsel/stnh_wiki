# The United Federation of Planets

- **Type:** Event
- **ID:** `theFederation.1`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** The United Federation of Planets (text key `theFederation.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationEarth` ([image](https://www.stnewhorizons.org/pictures/federationEarth.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

Our interstellar alliance has caught the public imagination. No longer is Earth an isolated backwater on the galactic stage, but a central component in a powerful block of shared values and interests.

This coalition of planets protects us, but there are many who wish for further integration to better secure ourselves against hostile neighbours. Many influential politicians on coalition worlds have signaled a desire to start this process, all that is needed is for one leader to step forth and make the proposal...

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"united_federation_of_planets"* is set
  - Global flag *"federation_in_progress"* is set
- **Any one of:**
  - Is United Earth Ufp: **yes**
  - **Not:** Country flag *"terra_prime"* is set
  - **All of:**
    - Country flag *"united_human_remnant"* is set
    - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
- Valid Federation Formation: **yes**
- **Not:** Country flag *"option_for_federation"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"option_for_federation"*

## Options (2)

1. Unity is in Earth's interests.
2. Now is not the time.

## Option 1 of 2: Unity is in Earth's interests.

Button text key: `theFederation.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1004](https://www.stnewhorizons.org/ai/events/theFederation.1004.md) after 28 days
  - **For every country:**
    - **Where:**
      - Is In Federation With: Root
      - **Not:** Is the same as The root scope
    - Set country flag *"considering_federation"*
    - Trigger event [theFederation.1000](https://www.stnewhorizons.org/ai/events/theFederation.1000.md) after 14 days (random delay up to 7 days)
  - Set country flag *"wants_federation"*
  - Set country flag *"federation_leader"*
  - Set global flag *"federation_in_progress"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1000.md) (`theFederation.1000`)
- [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md)

### Flags set

`considering_federation`, `federation_in_progress`, `federation_leader`, `wants_federation`

## Option 2 of 2: Now is not the time.

Button text key: `theFederation.1.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1](https://www.stnewhorizons.org/ai/events/theFederation.1.md) after 7000 days

### Triggers events

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`)

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"option_for_federation"*

## Triggered By (4)

Events that fire this event:

- [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`) - via option 1 "Understood.", option 2 "Understood."
- [`theFederation.0`](https://www.stnewhorizons.org/ai/events/theFederation.0.md) - via its own effects (not a specific option)
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`) - via option 2 "Now is not the time."
- [`theFederation.999`](https://www.stnewhorizons.org/ai/events/theFederation.999.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`) - from option 2
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1000.md) (`theFederation.1000`) - from option 1
- [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 15.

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
- depth 15: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`) <- **this event**

## Flags set by this event

`considering_federation`, `federation_in_progress`, `federation_leader`, `option_for_federation`, `wants_federation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
