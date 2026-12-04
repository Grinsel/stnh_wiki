# Condemn a War

- **Type:** Event
- **ID:** `STH_policy.20`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.20](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Condemn a War (text key `STH_policy.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Conflict creates instability and this ripples across the Quadrant threatening the peace that we have deemed important to our future plans. Our admiralty has prepared a list of ongoing wars in the known galaxy, presenting us with the choice on which to focus the \[Root.GetName\]'s diplomatic attention upon.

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

Button text key: `STH_policy.20.a`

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
    - Country flag *"policyCondemnStateA"* is set OR Country flag *"policyCondemnStateB"* is set
  - Remove country flag *"policyCondemnStateA"*
  - Remove country flag *"policyCondemnStateB"*
- **Target "war1a":**
  - Set country flag *"policyCondemnStateA"*
- **Target "war1b":**
  - Set country flag *"policyCondemnStateB"*
- Trigger event [STH_policy.21](https://www.stnewhorizons.org/ai/events/STH_policy.21.md)

### Triggers events

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.21.md) (`STH_policy.21`)

### Flags set

`policyCondemnStateA`, `policyCondemnStateB`

## Option 2 of 6: Investigate the \[war2a.GetName\] - \[war2b.GetName\] war.

Button text key: `STH_policy.20.b`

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
    - Country flag *"policyCondemnStateA"* is set OR Country flag *"policyCondemnStateB"* is set
  - Remove country flag *"policyCondemnStateA"*
  - Remove country flag *"policyCondemnStateB"*
- **Target "war2a":**
  - Set country flag *"policyCondemnStateA"*
- **Target "war2b":**
  - Set country flag *"policyCondemnStateB"*
- Trigger event [STH_policy.21](https://www.stnewhorizons.org/ai/events/STH_policy.21.md)

### Triggers events

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.21.md) (`STH_policy.21`)

### Flags set

`policyCondemnStateA`, `policyCondemnStateB`

## Option 3 of 6: Investigate the \[war3a.GetName\] - \[war3b.GetName\] war.

Button text key: `STH_policy.20.c`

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
    - Country flag *"policyCondemnStateA"* is set OR Country flag *"policyCondemnStateB"* is set
  - Remove country flag *"policyCondemnStateA"*
  - Remove country flag *"policyCondemnStateB"*
- **Target "war3a":**
  - Set country flag *"policyCondemnStateA"*
- **Target "war3b":**
  - Set country flag *"policyCondemnStateB"*
- Trigger event [STH_policy.21](https://www.stnewhorizons.org/ai/events/STH_policy.21.md)

### Triggers events

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.21.md) (`STH_policy.21`)

### Flags set

`policyCondemnStateA`, `policyCondemnStateB`

## Option 4 of 6: Investigate the \[war4a.GetName\] - \[war4b.GetName\] war.

Button text key: `STH_policy.20.d`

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
    - Country flag *"policyCondemnStateA"* is set OR Country flag *"policyCondemnStateB"* is set
  - Remove country flag *"policyCondemnStateA"*
  - Remove country flag *"policyCondemnStateB"*
- **Target "war4a":**
  - Set country flag *"policyCondemnStateA"*
- **Target "war4b":**
  - Set country flag *"policyCondemnStateB"*
- Trigger event [STH_policy.21](https://www.stnewhorizons.org/ai/events/STH_policy.21.md)

### Triggers events

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.21.md) (`STH_policy.21`)

### Flags set

`policyCondemnStateA`, `policyCondemnStateB`

## Option 5 of 6: Request a revised list.

Button text key: `STH_policy.20.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.20](https://www.stnewhorizons.org/ai/events/STH_policy.20.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`)

## Option 6 of 6: Back.

Button text key: `theFederation.95.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.10](https://www.stnewhorizons.org/ai/events/STH_policy.10.md)

### Triggers events

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)

## Triggered By (5)

Events that fire this event:

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - via option 1 "Condemn a War."
- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`) - via option 5 "Request a revised list."
- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.21.md) (`STH_policy.21`) - via option 4 "Back."
- [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.25.md) (`STH_policy.25`) - via option 6 "Back."
- [Rivals](https://www.stnewhorizons.org/ai/events/STH_policy.33.md) (`STH_policy.33`) - via option 6 "Back."

## Triggers (3)

Events this event fires:

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - from option 6
- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`) - from option 5
- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.21.md) (`STH_policy.21`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`) <- **this event**

## Flags set by this event

`policyCondemnStateA`, `policyCondemnStateB`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
