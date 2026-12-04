# \[mercenary_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.280`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.280](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.280)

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

Esteemed patron! What business brings you to us today? Have you seen our latest ship schematics? They will be the core of our new 'Personal Security' offer for civilian customers.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "mercenary enclave country":**
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - Is Leased: **yes**
    - Remember this as target *"loaned_mercenary_fleet"*

## Options (4)

1. We want to help you field a bigger fleet.
2. We want you to recall your fleet.
3. We are inclined to share our technology with you.
4. We'd like to discuss another matter.

## Option 1 of 4: We want to help you field a bigger fleet.

Button text key: `enclave.205.d`

### Shows if

The option is only shown if:

- **Target "mercenary enclave country":**
  - **Not:** Has active modifier **Mercenary Fleet Size Upgrade V**

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.235](https://www.stnewhorizons.org/ai/events/enclave.235.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.235.md) (`enclave.235`)

## Option 2 of 4: We want you to recall your fleet.

Button text key: `enclave.280.b`

### Requires

The option can only be picked if:

- **Target "mercenary enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 80

### Shows if

The option is only shown if:

- Target "loaned mercenary fleet" exists
- **Target "loaned mercenary fleet":**
  - **The controller:**
    - **Not:** Is the same as The root scope -> The controller
- **Target "mercenary enclave country":**
  - **Not:** Country flag *"fleet_commandeered"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.285](https://www.stnewhorizons.org/ai/events/enclave.285.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.285.md) (`enclave.285`)

## Option 3 of 4: We are inclined to share our technology with you.

Button text key: `enclave.280.c`

### Requires

The option can only be picked if:

- **Target "mercenary enclave country":**
  - **Not:** Country flag *"updating_databanks"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.2040](https://www.stnewhorizons.org/ai/events/enclave.2040.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.2040.md) (`enclave.2040`)

## Option 4 of 4: We'd like to discuss another matter.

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

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - via option 7 "As your Patron, we want to review our options."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.211.md) (`enclave.211`) - via option 7 "As your Patron, we want to review our options."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`) - via option 7 "As your Patron, we want to review our options."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.245.md) (`enclave.245`) - via option 7 "As your Patron, we want to review our options."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.250.md) (`enclave.250`) - via option 7 "As your Patron, we want to review our options."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`) - via option 7 "As your Patron, we want to review our options."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.260.md) (`enclave.260`) - via option 7 "As your Patron, we want to review our options."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.265.md) (`enclave.265`) - via option 7 "As your Patron, we want to review our options."

## Triggers (4)

Events this event fires:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - from option 4
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.235.md) (`enclave.235`) - from option 1
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.285.md) (`enclave.285`) - from option 2
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.2040.md) (`enclave.2040`) - from option 3

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.280.md) (`enclave.280`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
