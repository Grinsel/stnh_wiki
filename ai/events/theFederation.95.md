# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.95`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.95](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.95)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.95.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

The Federation's primary goal is peaceful coexistence with all races, and to this end the Council is willing to invest a great deal of time and material to improving relations with neighbouring worlds.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] has requested \[member_world_1.GetRulerTitle\] \[member_world_1.GetRulerName\] of \[member_world_1.Capital.GetName\] to lead the committee to compile a list of candidate governments to focus the Federation's diplomatic attention upon.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country type is **Ufp Member World**
  - Remember this as target *"member_world_1"*
- **Random Neighbor Country:**
  - **Where:**
    - Has communications with Root
    - Is AI-controlled
    - **None of these:**
      - Is at war with Root
      - Is the same as Root
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
  - Remember this as target *"diplomacy1"*
- **Random Neighbor Country:**
  - **Where:**
    - Has communications with Root
    - Is AI-controlled
    - **None of these:**
      - Is at war with Root
      - Is the same as Root
      - Is the same as Target "diplomacy1"
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
  - Remember this as target *"diplomacy2"*
- **Random Neighbor Country:**
  - **Where:**
    - Has communications with Root
    - Is AI-controlled
    - **None of these:**
      - Is at war with Root
      - Is the same as Root
      - Is the same as Target "diplomacy1"
      - Is the same as Target "diplomacy2"
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
  - Remember this as target *"diplomacy3"*
- **Random Neighbor Country:**
  - **Where:**
    - Has communications with Root
    - Is AI-controlled
    - **None of these:**
      - Is at war with Root
      - Is the same as Root
      - Is the same as Target "diplomacy1"
      - Is the same as Target "diplomacy2"
      - Is the same as Target "diplomacy3"
    - Is a normal country
    - Is not an Assimilator
    - Is Undine Empire: **no**
  - Remember this as target *"diplomacy4"*

## Options (6)

1. Improve relations with \[diplomacy1.GetName\].
2. Improve relations with \[diplomacy2.GetName\].
3. Improve relations with \[diplomacy3.GetName\].
4. Improve relations with \[diplomacy4.GetName\].
5. Request a revised list.
6. Back.

## Option 1 of 6: Improve relations with \[diplomacy1.GetName\].

Button text key: `theFederation.95.a`

### Requires

The option can only be picked if:

- Target "diplomacy1" exists

### Shows if

The option is only shown if:

- Target "diplomacy1" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"federationDiplomacyState"* is set
    - Remove country flag *"federationDiplomacyState"*
  - **Target "diplomacy1":**
    - Set country flag *"federationDiplomacyState"*
- Trigger event [theFederation.98](https://www.stnewhorizons.org/ai/events/theFederation.98.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.98.md) (`theFederation.98`)

### Flags set

`federationDiplomacyState`

## Option 2 of 6: Improve relations with \[diplomacy2.GetName\].

Button text key: `theFederation.95.b`

### Requires

The option can only be picked if:

- Target "diplomacy2" exists

### Shows if

The option is only shown if:

- Target "diplomacy2" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"federationDiplomacyState"* is set
    - Remove country flag *"federationDiplomacyState"*
  - **Target "diplomacy2":**
    - Set country flag *"federationDiplomacyState"*
- Trigger event [theFederation.98](https://www.stnewhorizons.org/ai/events/theFederation.98.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.98.md) (`theFederation.98`)

### Flags set

`federationDiplomacyState`

## Option 3 of 6: Improve relations with \[diplomacy3.GetName\].

Button text key: `theFederation.95.c`

### Requires

The option can only be picked if:

- Target "diplomacy3" exists

### Shows if

The option is only shown if:

- Target "diplomacy3" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"federationDiplomacyState"* is set
    - Remove country flag *"federationDiplomacyState"*
  - **Target "diplomacy3":**
    - Set country flag *"federationDiplomacyState"*
- Trigger event [theFederation.98](https://www.stnewhorizons.org/ai/events/theFederation.98.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.98.md) (`theFederation.98`)

### Flags set

`federationDiplomacyState`

## Option 4 of 6: Improve relations with \[diplomacy4.GetName\].

Button text key: `theFederation.95.d`

### Requires

The option can only be picked if:

- Target "diplomacy4" exists

### Shows if

The option is only shown if:

- Target "diplomacy4" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"federationDiplomacyState"* is set
    - Remove country flag *"federationDiplomacyState"*
  - **Target "diplomacy4":**
    - Set country flag *"federationDiplomacyState"*
- Trigger event [theFederation.98](https://www.stnewhorizons.org/ai/events/theFederation.98.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.98.md) (`theFederation.98`)

### Flags set

`federationDiplomacyState`

## Option 5 of 6: Request a revised list.

Button text key: `theFederation.95.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.95](https://www.stnewhorizons.org/ai/events/theFederation.95.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.95.md) (`theFederation.95`)

## Option 6 of 6: Back.

Button text key: `theFederation.95.f`

### Shows if

The option is only shown if:

- Is Earth Or Ufp Story Empire: **yes**

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.90](https://www.stnewhorizons.org/ai/events/theFederation.90.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)

## Triggered By (3)

Events that fire this event:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - via option 4 "Expand diplomatic outreach to neighbouring worlds."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.95.md) (`theFederation.95`) - via option 5 "Request a revised list."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.98.md) (`theFederation.98`) - via option 4 "Back."

## Triggers (3)

Events this event fires:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - from option 6
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.95.md) (`theFederation.95`) - from option 5
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.98.md) (`theFederation.98`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.95.md) (`theFederation.95`) <- **this event**

## Flags set by this event

`federationDiplomacyState`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
