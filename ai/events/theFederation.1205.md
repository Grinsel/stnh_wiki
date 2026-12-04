# Upgrade Fleet Potential

- **Type:** Event
- **ID:** `theFederation.1205`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1205](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Upgrade Fleet Potential (text key `theFederation.1205.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_mechanics.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

With these funds provided by the Federation Council, we could greatly expand our local fleet. More ships, more personnel, bigger and better training facilities... We would be able to do so much more to help keep the peace.

**Condition** (this text is used if):

- **Target "selected member world":**
  - **Not:** Has active modifier **Federation Fleet Size Upgrade**

## Description variant 2 of 5

In an ever-changing and complex galaxy, security concerns are paramount. Your donation would allow us to scale up our operations and help protect the Federations interests.

**Condition** (this text is used if):

- **Target "selected member world":**
  - **Not:** Has active modifier **Federation Fleet Size Upgrade II**
  - Has active modifier **Federation Fleet Size Upgrade**

## Description variant 3 of 5

Every additional contribution allows us to expand \[selected_member_world.GetName\] ability to support our Starfleet forces in keeping peace in the galaxy.

**Condition** (this text is used if):

- **Target "selected member world":**
  - **Not:** Has active modifier **Federation Fleet Size Upgrade III**
  - Has active modifier **Federation Fleet Size Upgrade II**

## Description variant 4 of 5

With this support from the Federation Council, we can ensure we are doing our part to ensure that the Federation is protected and our citizens are safe.

**Condition** (this text is used if):

- **Target "selected member world":**
  - **Not:** Has active modifier **Federation Fleet Size Upgrade IV**
  - Has active modifier **Federation Fleet Size Upgrade III**

## Description variant 5 of 5

This contribution provides the maximum reassurance to \[selected_member_world.GetName\] and other members of the council that the Federation takes the security of its member worlds with the utmost importance.

**Condition** (this text is used if):

- **Target "selected member world":**
  - **Not:** Has active modifier **Federation Fleet Size Upgrade V**
  - Has active modifier **Federation Fleet Size Upgrade IV**

## Options (6)

1. It's a deal!
2. It's a deal!
3. It's a deal!
4. It's a deal!
5. It's a deal!
6. Back.

## Option 1 of 6: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +20* (key `opinion20`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 1000
- **Resource Stockpile Compare:**
  - Resource: Alloys
  - Value: at least 500

### Shows if

The option is only shown if:

- **Target "selected member world":**
  - **Not:** Has active modifier **Federation Fleet Size Upgrade**

### Effects

- Huge Fixed Energy Cost: **yes**
- Medium Fixed Alloys Cost: **yes**
- ***Behind the scenes:***
  - **Target "selected member world":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
    - Apply modifier **"Federation Fleet Size Upgrade"** for -1 days
  - Trigger event [theFederation.1206](https://www.stnewhorizons.org/ai/events/theFederation.1206.md)

### Triggers events

- [Upgrade Fleet Potential](https://www.stnewhorizons.org/ai/events/theFederation.1206.md) (`theFederation.1206`)

## Option 2 of 6: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +20* (key `opinion20`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 2500
- **Resource Stockpile Compare:**
  - Resource: Alloys
  - Value: at least 1250

### Shows if

The option is only shown if:

- **Target "selected member world":**
  - **Not:** Has active modifier **Federation Fleet Size Upgrade II**
  - Has active modifier **Federation Fleet Size Upgrade**

### Effects

- Massive Fixed Energy Cost: **yes**
- Massive Fixed Alloys Cost: **yes**
- ***Behind the scenes:***
  - **Target "selected member world":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
    - Apply modifier **"Federation Fleet Size Upgrade II"** for -1 days
  - Trigger event [theFederation.1206](https://www.stnewhorizons.org/ai/events/theFederation.1206.md)

### Triggers events

- [Upgrade Fleet Potential](https://www.stnewhorizons.org/ai/events/theFederation.1206.md) (`theFederation.1206`)

## Option 3 of 6: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +20* (key `opinion20`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 5500
- **Resource Stockpile Compare:**
  - Resource: Alloys
  - Value: at least 2750

### Shows if

The option is only shown if:

- **Target "selected member world":**
  - **Not:** Has active modifier **Federation Fleet Size Upgrade III**
  - Has active modifier **Federation Fleet Size Upgrade II**

### Effects

- Colossal Fixed Energy Cost: **yes**
- Colossal Fixed Alloys Cost: **yes**
- ***Behind the scenes:***
  - **Target "selected member world":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
    - Apply modifier **"Federation Fleet Size Upgrade III"** for -1 days
  - Trigger event [theFederation.1206](https://www.stnewhorizons.org/ai/events/theFederation.1206.md)

### Triggers events

- [Upgrade Fleet Potential](https://www.stnewhorizons.org/ai/events/theFederation.1206.md) (`theFederation.1206`)

## Option 4 of 6: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +20* (key `opinion20`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 10000
- **Resource Stockpile Compare:**
  - Resource: Alloys
  - Value: at least 5000

### Shows if

The option is only shown if:

- **Target "selected member world":**
  - **Not:** Has active modifier **Federation Fleet Size Upgrade IV**
  - Has active modifier **Federation Fleet Size Upgrade III**

### Effects

- Gain Energy Credits -10000
- Gain Alloys -5000
- ***Behind the scenes:***
  - **Target "selected member world":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
    - Apply modifier **"Federation Fleet Size Upgrade IV"** for -1 days
  - Trigger event [theFederation.1206](https://www.stnewhorizons.org/ai/events/theFederation.1206.md)

### Triggers events

- [Upgrade Fleet Potential](https://www.stnewhorizons.org/ai/events/theFederation.1206.md) (`theFederation.1206`)

## Option 5 of 6: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +20* (key `opinion20`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 13000
- **Resource Stockpile Compare:**
  - Resource: Alloys
  - Value: at least 6500

### Shows if

The option is only shown if:

- **Target "selected member world":**
  - **Not:** Has active modifier **Federation Fleet Size Upgrade V**
  - Has active modifier **Federation Fleet Size Upgrade IV**

### Effects

- Gain Energy Credits -13000
- Gain Alloys -6500
- ***Behind the scenes:***
  - **Target "selected member world":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
    - Apply modifier **"Federation Fleet Size Upgrade V"** for -1 days
    - Upgrade Mercenary Starbase: **yes**
    - Set country flag *"maximally_effective_achievement"*
  - Trigger event [theFederation.1206](https://www.stnewhorizons.org/ai/events/theFederation.1206.md)

### Triggers events

- [Upgrade Fleet Potential](https://www.stnewhorizons.org/ai/events/theFederation.1206.md) (`theFederation.1206`)

### Flags set

`maximally_effective_achievement`

## Option 6 of 6: Back.

Button text key: `theFederation.170.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_council.102](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"selected_member_world"* is set
  - Remove country flag *"selected_member_world"*

### Triggers events

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)

## Triggered By (1)

Events that fire this event:

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) - via option 3 "Upgrade Fleet Potential."

## Triggers (2)

Events this event fires:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - from option 6
- [Upgrade Fleet Potential](https://www.stnewhorizons.org/ai/events/theFederation.1206.md) (`theFederation.1206`) - from option 1, option 2, option 3, option 4, option 5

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [Upgrade Fleet Potential](https://www.stnewhorizons.org/ai/events/theFederation.1205.md) (`theFederation.1205`) <- **this event**

## Flags set by this event

`maximally_effective_achievement`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
