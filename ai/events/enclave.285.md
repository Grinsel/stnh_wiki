# \[mercenary_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.285`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.285](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.285)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** \[mercenary_enclave_country.GetName\] (text key `enclave.205.name`)
- **Triggered only:** No (can fire on its own when its trigger conditions are met)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:mercenary_enclave_system`
- **Based on event:** [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) (inherits its definition)
- **Picture:** `mercenary_enclave_room` ([image](https://www.stnewhorizons.org/pictures/mercenary_enclave_room.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

You certainly understand that recalling a fleet is a sensitive matter. We have of course prepared the necessary loopholes in all our standard contracts, but we will need at least six months to bring the fleet back, and a... generous compensation to avoid upsetting our current customers.

We believe that this course of action is not in the best interests of our organization, but you are our patron - we'll make it happen if you wish it so.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "loaned mercenary fleet":**
  - **The controller:**
    - Remember this as target *"current_mercenary_client"*

## Options (8)

1. It's a deal!
2. It's a deal!
3. It's a deal!
4. It's a deal!
5. It's a deal!
6. It's a deal!
7. We'd like to discuss another matter.
8. Goodbye.

## Option 1 of 8: It's a deal!

Button text key: `DEAL`

**Tooltip:** *This will displease the Enclave.* (key `enclave.285.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 1500
- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 50

### Shows if

The option is only shown if:

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade**

### Effects

- Gain Energy Credits -1500
- Small Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = -15`
    - Set country flag *"fleet_commandeered"*
    - Trigger event [enclave.289](https://www.stnewhorizons.org/ai/events/enclave.289.md) after 90 days
  - **Target "current mercenary client":**
    - Trigger event [enclave.294](https://www.stnewhorizons.org/ai/events/enclave.294.md)

### Triggers events

- [`enclave.289`](https://www.stnewhorizons.org/ai/events/enclave.289.md)
- [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.294.md) (`enclave.294`)

### Flags set

`fleet_commandeered`

## Option 2 of 8: It's a deal!

Button text key: `DEAL`

**Tooltip:** *This will displease the Enclave.* (key `enclave.285.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 3000
- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 75

### Shows if

The option is only shown if:

- **Target "mercenary enclave country":**
  - Has active modifier **Mercenary Fleet Size Upgrade**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade II**

### Effects

- Massive Fixed Energy Cost: **yes**
- Gain Influence -75
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = -15`
    - Set country flag *"fleet_commandeered"*
    - Trigger event [enclave.289](https://www.stnewhorizons.org/ai/events/enclave.289.md) after 180 days
  - **Target "current mercenary client":**
    - Trigger event [enclave.295](https://www.stnewhorizons.org/ai/events/enclave.295.md)

### Triggers events

- [`enclave.289`](https://www.stnewhorizons.org/ai/events/enclave.289.md)
- [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.295.md) (`enclave.295`)

### Flags set

`fleet_commandeered`

## Option 3 of 8: It's a deal!

Button text key: `DEAL`

**Tooltip:** *This will displease the Enclave.* (key `enclave.285.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 6000
- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 100

### Shows if

The option is only shown if:

- **Target "mercenary enclave country":**
  - Has active modifier **Mercenary Fleet Size Upgrade II**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade III**

### Effects

- Colossal Fixed Energy Cost: **yes**
- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = -15`
    - Set country flag *"fleet_commandeered"*
    - Trigger event [enclave.289](https://www.stnewhorizons.org/ai/events/enclave.289.md) after 180 days
  - **Target "current mercenary client":**
    - Trigger event [enclave.296](https://www.stnewhorizons.org/ai/events/enclave.296.md)

### Triggers events

- [`enclave.289`](https://www.stnewhorizons.org/ai/events/enclave.289.md)
- [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.296.md) (`enclave.296`)

### Flags set

`fleet_commandeered`

## Option 4 of 8: It's a deal!

Button text key: `DEAL`

**Tooltip:** *This will displease the Enclave.* (key `enclave.285.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 10000
- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 125

### Shows if

The option is only shown if:

- **Target "mercenary enclave country":**
  - Has active modifier **Mercenary Fleet Size Upgrade III**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade IV**

### Effects

- Gain Energy Credits -10000
- Large Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = -15`
    - Set country flag *"fleet_commandeered"*
    - Trigger event [enclave.289](https://www.stnewhorizons.org/ai/events/enclave.289.md) after 180 days
  - **Target "current mercenary client":**
    - Trigger event [enclave.297](https://www.stnewhorizons.org/ai/events/enclave.297.md)

### Triggers events

- [`enclave.289`](https://www.stnewhorizons.org/ai/events/enclave.289.md)
- [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.297.md) (`enclave.297`)

### Flags set

`fleet_commandeered`

## Option 5 of 8: It's a deal!

Button text key: `DEAL`

**Tooltip:** *This will displease the Enclave.* (key `enclave.285.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 15000
- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 150

### Shows if

The option is only shown if:

- **Target "mercenary enclave country":**
  - Has active modifier **Mercenary Fleet Size Upgrade IV**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade V**

### Effects

- Gain Energy Credits -15000
- Large Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = -15`
    - Set country flag *"fleet_commandeered"*
    - Trigger event [enclave.289](https://www.stnewhorizons.org/ai/events/enclave.289.md) after 180 days
  - **Target "current mercenary client":**
    - Trigger event [enclave.298](https://www.stnewhorizons.org/ai/events/enclave.298.md)

### Triggers events

- [`enclave.289`](https://www.stnewhorizons.org/ai/events/enclave.289.md)
- [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.298.md) (`enclave.298`)

### Flags set

`fleet_commandeered`

## Option 6 of 8: It's a deal!

Button text key: `DEAL`

**Tooltip:** *This will displease the Enclave.* (key `enclave.285.tooltip`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 22000
- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 200

### Shows if

The option is only shown if:

- **Target "mercenary enclave country":**
  - Has active modifier **Mercenary Fleet Size Upgrade V**

### Effects

- Gain Energy Credits -22000
- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = -15`
    - Set country flag *"fleet_commandeered"*
    - Trigger event [enclave.289](https://www.stnewhorizons.org/ai/events/enclave.289.md) after 180 days
  - **Target "current mercenary client":**
    - Trigger event [enclave.299](https://www.stnewhorizons.org/ai/events/enclave.299.md)

### Triggers events

- [`enclave.289`](https://www.stnewhorizons.org/ai/events/enclave.289.md)
- [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.299.md) (`enclave.299`)

### Flags set

`fleet_commandeered`

## Option 7 of 8: We'd like to discuss another matter.

Button text key: `enclave.215.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

## Option 8 of 8: Goodbye.

Button text key: `GOODBYE`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Set country flag *"mercenary_enclave_diplomacy_engaged"*

## Triggered By (1)

Events that fire this event:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.280.md) (`enclave.280`) - via option 2 "We want you to recall your fleet."

## Triggers (8)

Events this event fires:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - from option 7
- [`enclave.289`](https://www.stnewhorizons.org/ai/events/enclave.289.md) - from option 1, option 2, option 3, option 4, option 5, option 6
- [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.294.md) (`enclave.294`) - from option 1
- [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.295.md) (`enclave.295`) - from option 2
- [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.296.md) (`enclave.296`) - from option 3
- [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.297.md) (`enclave.297`) - from option 4
- [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.298.md) (`enclave.298`) - from option 5
- [Termination Notice](https://www.stnewhorizons.org/ai/events/enclave.299.md) (`enclave.299`) - from option 6

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.285.md) (`enclave.285`) <- **this event**

## Flags set by this event

`fleet_commandeered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
