# The United Federation of Planets

- **Type:** Event
- **ID:** `theFederation.1000`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1000](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** The United Federation of Planets (text key `theFederation.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationSigned` ([image](https://www.stnewhorizons.org/pictures/federationSigned.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

\[federationLeader.GetRulerTitle\] \[federationLeader.GetRulerName\] of the \[federationLeader.GetName\] has formally called on all members of our coalition to take the next step toward integration, through the formation of a true multiplanetary federal state. The 'United Federation of Planets'.

Debate sweeps \[Root.Capital.GetName\], as \[Root.GetRulerTitle\] \[Root.GetRulerName\] must decide whether to embrace the \[federationLeader.GetSpeciesAdj\] initiative.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"federationQuestionCountry"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"federation_leader"* is set
  - Remember this as target *"federationLeader"*

## Options (2)

1. Unity is in the \[Root.GetName\]'s interests.
2. Now is not the time.

## Option 1 of 2: Unity is in the \[Root.GetName\]'s interests.

Button text key: `theFederation.1000.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"wants_federation"*
  - **For every country:**
    - **Where:**
      - Is In Federation With: Root
      - **Not:** Is the same as The root scope
    - Trigger event [theFederation.1001](https://www.stnewhorizons.org/ai/events/theFederation.1001.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x100)** if
  - **Any one of:**
    - Is United Earth Ufp: **yes**
    - Is a Vulcan story empire
    - Country flag *"andorian_empire"* is set
    - Country flag *"tellarian_technocracy"* is set
    - Country flag *"denobulan_unity"* is set
    - Country flag *"rigellian_consortium"* is set
- **More likely (x2)** if Has Ai Personality: Federation Builders

### Triggers events

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1001.md) (`theFederation.1001`)

### Flags set

`wants_federation`

## Option 2 of 2: Now is not the time.

Button text key: `theFederation.1000.b`

### Effects

- ***Behind the scenes:***
  - Set country flag *"not_wants_federation"*
  - **For every country:**
    - **Where:**
      - Is In Federation With: Root
      - **Not:** Is the same as The root scope
    - Trigger event [theFederation.1002](https://www.stnewhorizons.org/ai/events/theFederation.1002.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1002.md) (`theFederation.1002`)

### Flags set

`not_wants_federation`

## Triggered By (5)

Events that fire this event:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`) - via option 1 "Unity is in Earth's interests."
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.2.md) (`theFederation.2`) - via option 1 "It is logical to unite."
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.3.md) (`theFederation.3`) - via option 1 "\[Root.Capital.GetName\] supports a Federation of equals."
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.4.md) (`theFederation.4`) - via option 1 "Unity is in Tellar's interests."
- [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1001.md) (`theFederation.1001`) - from option 1
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1002.md) (`theFederation.1002`) - from option 2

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
- depth 16: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1000.md) (`theFederation.1000`) <- **this event**

## Flags set by this event

`not_wants_federation`, `wants_federation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
