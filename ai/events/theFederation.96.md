# \[Root.GetSpecialCountryAdjective\] Council

- **Type:** Event
- **ID:** `theFederation.96`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.96](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.96)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[Root.GetSpecialCountryAdjective\] Council (text key `theFederation.96.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Conflict anywhere in the galaxy strikes against the core of the Federation's principles, and as such there are many in the Council who wish to use the Federation's political influence to bring pressure to bear on those who propagate it.

A panel of Starfleet Admirals has compiled a dossier of ongoing wars in the known galaxy, presenting \[Root.GetRulerTitle\] \[Root.GetRulerName\] with the choice on which to focus the Federation's diplomatic attention upon.

## Description variant 2 of 2

Conflict anywhere in the galaxy has the risk of spilling over and threatening the Union's safety, and as such there are many in the Council who wish to use the Union's political influence to bring pressure to bear on those who propagate it.

A panel of Interstellar Guard Admirals has compiled a dossier of ongoing wars in the known galaxy, presenting \[Root.GetRulerTitle\] \[Root.GetRulerName\] with the choice on which to focus the Union's diplomatic attention upon.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The root scope:**
  - Remember this as target *"war1a"*
  - Remember this as target *"war1b"*
  - Remember this as target *"war2a"*
  - Remember this as target *"war2b"*
  - Remember this as target *"war3a"*
  - Remember this as target *"war3b"*
  - Remember this as target *"war4a"*
  - Remember this as target *"war4b"*
- **Pick a random country:**
  - **Where:**
    - Has communications with Root
    - Is AI-controlled
    - Is the war leader
    - **Not:** Is the same as Root
    - Is a normal country
  - Remember this as target *"war1a"*
  - Remember this as target *"war1b"*
- **Pick a random country:**
  - **Where:**
    - Target "war1a" exists
    - Is AI-controlled
    - Is the war leader
    - Is at war with Target "war1a"
    - **Not:** Is the same as Target "war1a"
    - MinorMajorRebelEmpire: **yes**
  - Remember this as target *"war1b"*
- **Pick a random country:**
  - **Where:**
    - Has communications with Root
    - Is AI-controlled
    - Is the war leader
    - **Not:** Is at war with Root
    - **Not:** Is the same as Root
    - **Not:** Is the same as Target "war1a"
    - Is a normal country
  - Remember this as target *"war2a"*
  - Remember this as target *"war2b"*
- **Pick a random country:**
  - **Where:**
    - Target "war2a" exists
    - Is AI-controlled
    - Is the war leader
    - Is at war with Target "war2a"
    - **Not:** Is the same as Target "war2a"
    - MinorMajorRebelEmpire: **yes**
  - Remember this as target *"war2b"*
- **Pick a random country:**
  - **Where:**
    - Has communications with Root
    - Is AI-controlled
    - Is the war leader
    - **Not:** Is at war with Root
    - **Not:** Is the same as Root
    - **Not:** Is the same as Target "war1a"
    - **Not:** Is the same as Target "war2a"
    - Is a normal country
  - Remember this as target *"war3a"*
  - Remember this as target *"war3b"*
- **Pick a random country:**
  - **Where:**
    - Target "war3a" exists
    - Is AI-controlled
    - Is the war leader
    - Is at war with Target "war3a"
    - **Not:** Is the same as Target "war3a"
    - MinorMajorRebelEmpire: **yes**
  - Remember this as target *"war3b"*
- **Pick a random country:**
  - **Where:**
    - Has communications with Root
    - Is AI-controlled
    - Is the war leader
    - **Not:** Is at war with Root
    - **Not:** Is the same as Root
    - **Not:** Is the same as Target "war1a"
    - **Not:** Is the same as Target "war2a"
    - **Not:** Is the same as Target "war3a"
    - Is a normal country
  - Remember this as target *"war4a"*
  - Remember this as target *"war4b"*
- **Pick a random country:**
  - **Where:**
    - Target "war4a" exists
    - Is AI-controlled
    - Is the war leader
    - Is at war with Target "war4a"
    - **Not:** Is Country: Event Target:War4a
    - MinorMajorRebelEmpire: **yes**
  - Remember this as target *"war4b"*

## Options (6)

1. Investigate the \[war1a.GetName\] - \[war1b.GetName\] war.
2. Investigate the \[war2a.GetName\] - \[war2b.GetName\] war.
3. Investigate the \[war3a.GetName\] - \[war3b.GetName\] war.
4. Investigate the \[war4a.GetName\] - \[war4b.GetName\] war.
5. Request a revised list.
6. Back.

## Option 1 of 6: Investigate the \[war1a.GetName\] - \[war1b.GetName\] war.

Button text key: `theFederation.96.a`

### Requires

The option can only be picked if:

- Target "war1a" exists
- Target "war1b" exists
- **None of these:**
  - Is Country: Event Target:War1a
  - Is Country: Event Target:War1b
- **Target "war1a":**
  - **Not:** Is the same as Target "war1b"

### Shows if

The option is only shown if:

- Target "war1a" exists
- Target "war1b" exists
- **None of these:**
  - Is Country: Event Target:War1a
  - Is Country: Event Target:War1b
- **Target "war1a":**
  - **Not:** Is the same as Target "war1b"

### Effects

- **For every country:**
  - **Where:**
    - Country flag *"federationCondemnStateA"* is set OR Country flag *"federationCondemnStateB"* is set
  - Remove country flag *"federationCondemnStateA"*
  - Remove country flag *"federationCondemnStateB"*
- **Target "war1a":**
  - Set country flag *"federationCondemnStateA"*
- **Target "war1b":**
  - Set country flag *"federationCondemnStateB"*
- Trigger event [theFederation.97](https://www.stnewhorizons.org/ai/events/theFederation.97.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.97.md) (`theFederation.97`)

### Flags set

`federationCondemnStateA`, `federationCondemnStateB`

## Option 2 of 6: Investigate the \[war2a.GetName\] - \[war2b.GetName\] war.

Button text key: `theFederation.96.b`

### Requires

The option can only be picked if:

- Target "war2a" exists
- Target "war2b" exists
- **None of these:**
  - Is Country: Event Target:War2a
  - Is Country: Event Target:War2b
- **Target "war2a":**
  - **Not:** Is the same as Target "war2b"

### Shows if

The option is only shown if:

- Target "war2a" exists
- Target "war2b" exists
- **None of these:**
  - Is Country: Event Target:War2a
  - Is Country: Event Target:War2b
- **Target "war2a":**
  - **Not:** Is the same as Target "war2b"

### Effects

- **For every country:**
  - **Where:**
    - Country flag *"federationCondemnStateA"* is set OR Country flag *"federationCondemnStateB"* is set
  - Remove country flag *"federationCondemnStateA"*
  - Remove country flag *"federationCondemnStateB"*
- **Target "war2a":**
  - Set country flag *"federationCondemnStateA"*
- **Target "war2b":**
  - Set country flag *"federationCondemnStateB"*
- Trigger event [theFederation.97](https://www.stnewhorizons.org/ai/events/theFederation.97.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.97.md) (`theFederation.97`)

### Flags set

`federationCondemnStateA`, `federationCondemnStateB`

## Option 3 of 6: Investigate the \[war3a.GetName\] - \[war3b.GetName\] war.

Button text key: `theFederation.96.c`

### Requires

The option can only be picked if:

- Target "war3a" exists
- Target "war3b" exists
- **None of these:**
  - Is Country: Event Target:War3a
  - Is Country: Event Target:War3b
- **Target "war3a":**
  - **Not:** Is the same as Target "war3b"

### Shows if

The option is only shown if:

- Target "war3a" exists
- Target "war3b" exists
- **None of these:**
  - Is Country: Event Target:War3a
  - Is Country: Event Target:War3b
- **Target "war3a":**
  - **Not:** Is the same as Target "war3b"

### Effects

- **For every country:**
  - **Where:**
    - Country flag *"federationCondemnStateA"* is set OR Country flag *"federationCondemnStateB"* is set
  - Remove country flag *"federationCondemnStateA"*
  - Remove country flag *"federationCondemnStateB"*
- **Target "war3a":**
  - Set country flag *"federationCondemnStateA"*
- **Target "war3b":**
  - Set country flag *"federationCondemnStateB"*
- Trigger event [theFederation.97](https://www.stnewhorizons.org/ai/events/theFederation.97.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.97.md) (`theFederation.97`)

### Flags set

`federationCondemnStateA`, `federationCondemnStateB`

## Option 4 of 6: Investigate the \[war4a.GetName\] - \[war4b.GetName\] war.

Button text key: `theFederation.96.d`

### Requires

The option can only be picked if:

- Target "war4a" exists
- Target "war4b" exists
- **None of these:**
  - Is Country: Event Target:War4a
  - Is Country: Event Target:War4b
- **Target "war4a":**
  - **Not:** Is the same as Target "war4b"

### Shows if

The option is only shown if:

- Target "war4a" exists
- Target "war4b" exists
- **None of these:**
  - Is Country: Event Target:War4a
  - Is Country: Event Target:War4b
- **Target "war4a":**
  - **Not:** Is the same as Target "war4b"

### Effects

- **For every country:**
  - **Where:**
    - Country flag *"federationCondemnStateA"* is set OR Country flag *"federationCondemnStateB"* is set
  - Remove country flag *"federationCondemnStateA"*
  - Remove country flag *"federationCondemnStateB"*
- **Target "war4a":**
  - Set country flag *"federationCondemnStateA"*
- **Target "war4b":**
  - Set country flag *"federationCondemnStateB"*
- Trigger event [theFederation.97](https://www.stnewhorizons.org/ai/events/theFederation.97.md)

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.97.md) (`theFederation.97`)

### Flags set

`federationCondemnStateA`, `federationCondemnStateB`

## Option 5 of 6: Request a revised list.

Button text key: `theFederation.96.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.96](https://www.stnewhorizons.org/ai/events/theFederation.96.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.96.md) (`theFederation.96`)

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

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - via option 6 "React to a galactic conflict."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.96.md) (`theFederation.96`) - via option 5 "Request a revised list."
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.97.md) (`theFederation.97`) - via option 4 "Back."

## Triggers (3)

Events this event fires:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`) - from option 6
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.96.md) (`theFederation.96`) - from option 5
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.97.md) (`theFederation.97`) - from option 1, option 2, option 3, option 4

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
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.96.md) (`theFederation.96`) <- **this event**

## Flags set by this event

`federationCondemnStateA`, `federationCondemnStateB`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
