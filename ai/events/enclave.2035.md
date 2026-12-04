# Logistic Support Contract Ending

- **Type:** Event
- **ID:** `enclave.2035`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2035](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2035)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** Logistic Support Contract Ending (text key `enclave.2035.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_mercenary_enclave` ([image](https://www.stnewhorizons.org/pictures/mercenary_enclave.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

Dearest client,

The Logistic Support service we provide you is due for renewal. As per the terms of our contract: if we do not receive prompt instructions to do otherwise, you will be automatically billed for renewal of this service.

We trust that you are satisfied, and look forward to doing more business with you!

## Options (6)

1. It's a deal!
2. It's a deal!
3. It's a deal!
4. It's a deal!
5. It's a deal!
6. We don't need this service right now.

## Option 1 of 6: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +20* (key `opinion20`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 1000

### Shows if

The option is only shown if:

- Max Naval Capacity: fewer than 76

### Effects

- Huge Fixed Energy Cost: **yes**
- Apply modifier **"Logistic Support Solutions"** for 3600 days
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
  - Trigger event [enclave.2035](https://www.stnewhorizons.org/ai/events/enclave.2035.md) after 3600 days

### Triggers events

- [Logistic Support Contract Ending](https://www.stnewhorizons.org/ai/events/enclave.2035.md) (`enclave.2035`)

## Option 2 of 6: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +20* (key `opinion20`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 1500

### Shows if

The option is only shown if:

- Max Naval Capacity: more than 75
- Max Naval Capacity: fewer than 151

### Effects

- Gain Energy Credits -1500
- Apply modifier **"Logistic Support Solutions"** for 3600 days
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
  - Trigger event [enclave.2035](https://www.stnewhorizons.org/ai/events/enclave.2035.md) after 3600 days

### Triggers events

- [Logistic Support Contract Ending](https://www.stnewhorizons.org/ai/events/enclave.2035.md) (`enclave.2035`)

## Option 3 of 6: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +20* (key `opinion20`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 2500

### Shows if

The option is only shown if:

- Max Naval Capacity: more than 150
- Max Naval Capacity: fewer than 276

### Effects

- Massive Fixed Energy Cost: **yes**
- Apply modifier **"Logistic Support Solutions"** for 3600 days
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
  - Trigger event [enclave.2035](https://www.stnewhorizons.org/ai/events/enclave.2035.md) after 3600 days

### Triggers events

- [Logistic Support Contract Ending](https://www.stnewhorizons.org/ai/events/enclave.2035.md) (`enclave.2035`)

## Option 4 of 6: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +20* (key `opinion20`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 4000

### Shows if

The option is only shown if:

- Max Naval Capacity: more than 275
- Max Naval Capacity: fewer than 451

### Effects

- Colossal Fixed Energy Cost: **yes**
- Apply modifier **"Logistic Support Solutions"** for 3600 days
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
  - Trigger event [enclave.2035](https://www.stnewhorizons.org/ai/events/enclave.2035.md) after 3600 days

### Triggers events

- [Logistic Support Contract Ending](https://www.stnewhorizons.org/ai/events/enclave.2035.md) (`enclave.2035`)

## Option 5 of 6: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +20* (key `opinion20`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 6000

### Shows if

The option is only shown if:

- Max Naval Capacity: more than 450

### Effects

- Colossal Fixed Energy Cost: **yes**
- Apply modifier **"Logistic Support Solutions"** for 3600 days
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 20`
  - Trigger event [enclave.2035](https://www.stnewhorizons.org/ai/events/enclave.2035.md) after 3600 days

### Triggers events

- [Logistic Support Contract Ending](https://www.stnewhorizons.org/ai/events/enclave.2035.md) (`enclave.2035`)

## Option 6 of 6: We don't need this service right now.

Button text key: `enclave.2035.a`

## Triggered By (2)

Events that fire this event:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.2030.md) (`enclave.2030`) - via option 1 "It's a deal!", option 2 "It's a deal!", option 3 "It's a deal!", option 4 "It's a deal!", option 5 "It's a deal!"
- [Logistic Support Contract Ending](https://www.stnewhorizons.org/ai/events/enclave.2035.md) (`enclave.2035`) - via option 1 "It's a deal!", option 2 "It's a deal!", option 3 "It's a deal!", option 4 "It's a deal!", option 5 "It's a deal!"

## Triggers (1)

Events this event fires:

- [Logistic Support Contract Ending](https://www.stnewhorizons.org/ai/events/enclave.2035.md) (`enclave.2035`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.2030.md) (`enclave.2030`)
- depth 5: [Logistic Support Contract Ending](https://www.stnewhorizons.org/ai/events/enclave.2035.md) (`enclave.2035`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
