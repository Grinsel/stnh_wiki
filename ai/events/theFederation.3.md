# The United Federation of Planets

- **Type:** Event
- **ID:** `theFederation.3`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.3](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** The United Federation of Planets (text key `theFederation.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationAndor` ([image](https://www.stnewhorizons.org/pictures/federationAndor.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our alliances have changed the Empire. Gone are the days of endless quarreling and suspicion, now the \[Root.GetName\] stands at the top of a powerful alliance of worlds, and the potential of this arrangement has caught the public imagination.

This coalition of planets protects us, but there are many who wish for further integration to better secure ourselves against hostile powers further afield. Debate is split as to the shape of this project, whether it should be a true Federation of equals or a Union focused on \[Root.Capital.GetName\].

Politicians across the alliance's member worlds have signaled a desire to start this process, all that is needed is for \[Root.Capital.GetName\] to step forth and make the proposal...

## Description variant 2 of 2

Our alliance with the Pinkskins has changed the Empire. Gone are the days of endless quarreling and suspicion, and the potential of this arrangement has caught the public imagination. No longer is Andoria on constant alert against her neighbours, but a central component in a powerful block of shared values and interests.

This coalition of planets protects us, but there are many who wish for further integration to better secure ourselves against hostile powers further afield. Politicians on all four worlds have signaled a desire to start this process, all that is needed is for one leader to step forth and make the proposal...

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"united_federation_of_planets"* is set
  - Global flag *"federation_in_progress"* is set
- Country flag *"andorian_empire"* is set
- Has Prefed Crisis In Progress: **no**
- Valid Federation Formation: OR Valid Isu Formation:
- **Not:** Country flag *"option_for_federation"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"option_for_federation"*

## Options (3)

1. \[Root.Capital.GetName\] supports a Federation of equals.
2. \[Root.Capital.GetName\] supports an \[Root.GetSpeciesName\]-dominated Union.
3. Now is not the time.

## Option 1 of 3: \[Root.Capital.GetName\] supports a Federation of equals.

Button text key: `theFederation.3.a`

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

### Triggers events

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1000.md) (`theFederation.1000`)
- [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md)

### Flags set

`considering_federation`, `federation_in_progress`, `federation_leader`, `wants_federation`

## Option 2 of 3: \[Root.Capital.GetName\] supports an \[Root.GetSpeciesName\]-dominated Union.

Button text key: `theFederation.3.c`

### Requires

The option can only be picked if:

- Valid Isu Formation: **yes**

### Shows if

The option is only shown if:

- Valid Isu Formation: **yes**

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1104](https://www.stnewhorizons.org/ai/events/theFederation.1104.md) after 28 days
  - **For every country:**
    - **Where:**
      - Is In Federation With: Root
      - **Not:** Is the same as The root scope
    - Set country flag *"considering_isu"*
    - Trigger event [theFederation.1100](https://www.stnewhorizons.org/ai/events/theFederation.1100.md) after 14 days (random delay up to 7 days)
  - Set country flag *"wants_isu"*
  - Set country flag *"isu_leader"*
  - Set global flag *"isu_in_progress"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [The Interstellar Union](https://www.stnewhorizons.org/ai/events/theFederation.1100.md) (`theFederation.1100`)
- [`theFederation.1104`](https://www.stnewhorizons.org/ai/events/theFederation.1104.md)

### Flags set

`considering_isu`, `isu_in_progress`, `isu_leader`, `wants_isu`

## Option 3 of 3: Now is not the time.

Button text key: `theFederation.3.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.3](https://www.stnewhorizons.org/ai/events/theFederation.3.md) after 7000 days

### Triggers events

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.3.md) (`theFederation.3`)

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"option_for_federation"*

## Triggered By (3)

Events that fire this event:

- [`theFederation.0`](https://www.stnewhorizons.org/ai/events/theFederation.0.md) - via its own effects (not a specific option)
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.3.md) (`theFederation.3`) - via option 3 "Now is not the time."
- [`theFederation.999`](https://www.stnewhorizons.org/ai/events/theFederation.999.md) - via its own effects (not a specific option)

## Triggers (5)

Events this event fires:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.3.md) (`theFederation.3`) - from option 3
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1000.md) (`theFederation.1000`) - from option 1
- [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md) - from option 1
- [The Interstellar Union](https://www.stnewhorizons.org/ai/events/theFederation.1100.md) (`theFederation.1100`) - from option 2
- [`theFederation.1104`](https://www.stnewhorizons.org/ai/events/theFederation.1104.md) - from option 2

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
- depth 15: [`theFederation.999`](https://www.stnewhorizons.org/ai/events/theFederation.999.md)
- depth 16: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.3.md) (`theFederation.3`) <- **this event**

## Flags set by this event

`considering_federation`, `considering_isu`, `federation_in_progress`, `federation_leader`, `isu_in_progress`, `isu_leader`, `option_for_federation`, `wants_federation`, `wants_isu`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
