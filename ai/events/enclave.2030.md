# \[mercenary_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.2030`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2030](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.2030)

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

Our logistic support service is there to help you deploy your fleets to the farthest reaches of the galaxy. Our dedicated experts will make sure that your ships are equipped with all they need, from ammunition to food, down to the last bolt on your temperature regulators. Additionally, we will set up supply depots ahead of the fleet, or broker provisioning contracts with local civilian companies. Your ships deserve the best care, and we are here to provide it.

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

**Tooltip:** *Opinion: +10* (key `opinion10`)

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
      - `amount = 10`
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

## Triggered By (8)

Events that fire this event:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - via option 6 "What logistical solutions can you offer?"
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.211.md) (`enclave.211`) - via option 6 "What logistical solutions can you offer?"
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`) - via option 6 "What logistical solutions can you offer?"
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.245.md) (`enclave.245`) - via option 6 "What logistical solutions can you offer?"
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.250.md) (`enclave.250`) - via option 6 "What logistical solutions can you offer?"
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`) - via option 6 "What logistical solutions can you offer?"
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.260.md) (`enclave.260`) - via option 6 "What logistical solutions can you offer?"
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.265.md) (`enclave.265`) - via option 6 "What logistical solutions can you offer?"

## Triggers (2)

Events this event fires:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - from option 6
- [Logistic Support Contract Ending](https://www.stnewhorizons.org/ai/events/enclave.2035.md) (`enclave.2035`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.2030.md) (`enclave.2030`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
