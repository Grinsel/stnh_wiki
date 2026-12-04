# \[mercenary_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.235`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.235](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.235)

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

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

With these funds, we could greatly expand our operation. More ships, more personnel, bigger and better training facilities... We would be able to do so much more to help keep the peace.

**Condition** (this text is used if):

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade**

## Description variant 2 of 5

In an ever-changing and complex galaxy, security concerns are paramount. Your donation would allow us to scale up our operations and services !

**Condition** (this text is used if):

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade II**
  - Has active modifier **Mercenary Fleet Size Upgrade**

## Description variant 3 of 5

Just imagine: \[mercenary_enclave_country.GetName\] deployed all across the galaxy for civilian and military operation... An unprecedented level of security for all...

**Condition** (this text is used if):

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade III**
  - Has active modifier **Mercenary Fleet Size Upgrade II**

## Description variant 4 of 5

When we started this, one of our founders had a dream: to do for galactic security what megacorps have done for inequality. Today, I am excited to say that this goal is within our reach.

**Condition** (this text is used if):

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade IV**
  - Has active modifier **Mercenary Fleet Size Upgrade III**

## Description variant 5 of 5

\*We will field the LARGEST fleet in the galaxy! Credits will flow. Civilians will finally enjoy the stability they deserve. Nations will fight for our contracts... Oh the face of our shareholders when I tell them the news!

**Condition** (this text is used if):

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade V**
  - Has active modifier **Mercenary Fleet Size Upgrade IV**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "mercenary enclave country":**
  - **The species:**
    - Remember this as target *"mercenary_enclave_species"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship size is **Mercenary Starbase**
    - **The star system:**
      - Remember this as target *"mercenary_enclave_system"*
      - **If the following is true:**
        - space_owner exists
      - **Then do:**
        - **Space Owner:**
          - Remember this as target *"mercenary_patron"*
- Run In Ai Mode: **yes**

## Options (6)

1. It's a deal!
2. It's a deal!
3. It's a deal!
4. It's a deal!
5. It's a deal!
6. We'd like to discuss another matter.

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

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade**

### Effects

- Huge Fixed Energy Cost: **yes**
- Medium Fixed Alloys Cost: **yes**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
    - Apply modifier **"Mercenary Fleet Size Upgrade"** for -1 days
    - Upgrade Mercenary Starbase: **yes**
  - Trigger event [enclave.225](https://www.stnewhorizons.org/ai/events/enclave.225.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`)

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

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade II**
  - Has active modifier **Mercenary Fleet Size Upgrade**

### Effects

- Massive Fixed Energy Cost: **yes**
- Massive Fixed Alloys Cost: **yes**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
    - Apply modifier **"Mercenary Fleet Size Upgrade II"** for -1 days
    - Upgrade Mercenary Starbase: **yes**
  - Trigger event [enclave.225](https://www.stnewhorizons.org/ai/events/enclave.225.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`)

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

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade III**
  - Has active modifier **Mercenary Fleet Size Upgrade II**

### Effects

- Colossal Fixed Energy Cost: **yes**
- Colossal Fixed Alloys Cost: **yes**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
    - Apply modifier **"Mercenary Fleet Size Upgrade III"** for -1 days
    - Upgrade Mercenary Starbase: **yes**
  - Trigger event [enclave.225](https://www.stnewhorizons.org/ai/events/enclave.225.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`)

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

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade IV**
  - Has active modifier **Mercenary Fleet Size Upgrade III**

### Effects

- Gain Energy Credits -10000
- Gain Alloys -5000
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
    - Apply modifier **"Mercenary Fleet Size Upgrade IV"** for -1 days
    - Upgrade Mercenary Starbase: **yes**
  - Trigger event [enclave.225](https://www.stnewhorizons.org/ai/events/enclave.225.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`)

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

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade V**
  - Has active modifier **Mercenary Fleet Size Upgrade IV**

### Effects

- Gain Energy Credits -13000
- Gain Alloys -6500
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
    - Apply modifier **"Mercenary Fleet Size Upgrade V"** for -1 days
    - Upgrade Mercenary Starbase: **yes**
    - Set country flag *"maximally_effective_achievement"*
  - Trigger event [enclave.225](https://www.stnewhorizons.org/ai/events/enclave.225.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`)

### Flags set

`maximally_effective_achievement`

## Option 6 of 6: We'd like to discuss another matter.

Button text key: `enclave.215.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Set country flag *"mercenary_enclave_diplomacy_engaged"*

## Triggered By (1)

Events that fire this event:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.280.md) (`enclave.280`) - via option 1 "We want to help you field a bigger fleet."

## Triggers (2)

Events this event fires:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - from option 6
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.235.md) (`enclave.235`) <- **this event**

## Flags set by this event

`maximally_effective_achievement`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
