# \[mercenary_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.215`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.215](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.215)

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

Do you wish to terminate or prolong a contract? Let us prepare the necessary documents. We are currently running a promotion where customers receive a complimentary crate of grenades for every renewed contract!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - Is Leased: **yes**
  - Remember this as target *"mercenary_fleet"*
- Run In Ai Mode: **yes**

## Options (4)

1. We wish to extend our contract.
2. We wish to terminate our contract.
3. We'd like to discuss another matter.
4. Goodbye.

## Option 1 of 4: We wish to extend our contract.

Button text key: `enclave.215.b`

**Tooltip:** *Opinion: +5* (key `opinion5`)

### Effects

- **Ai Trade Facility:**
  - Offer Prolong Fleet Contract: **yes**
  - **Info Gathering:**
    - **Get Trade Data:**
      - **Target:** event_target:mercenary_enclave_country
  - **Option Selection:**
    - **If the following is true:**
      - **Is Offer Terms Actual:**
        - **Target:** event_target:mercenary_enclave_country
    - **Then do:**
      - **Make Special Trade:**
        - **Target:** event_target:mercenary_enclave_country
      - **Target "mercenary enclave country":**
        - **Add Trust:**
          - Who: Root
          - `amount = 5`
  - **Allow:**
    - **Can Afford Special Offer:**
      - **Target:** event_target:mercenary_enclave_country
- ***Behind the scenes:***
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

## Option 2 of 4: We wish to terminate our contract.

Button text key: `enclave.215.c`

### Effects

- ***Behind the scenes:***
  - **Target "mercenary fleet":**
    - **End Fleet Contract:**
      - Initiator: Root
      - Reason: Cancelled
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

## Option 3 of 4: We'd like to discuss another matter.

Button text key: `enclave.215.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

## Option 4 of 4: Goodbye.

Button text key: `GOODBYE`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Set country flag *"mercenary_enclave_diplomacy_engaged"*

## Triggered By (8)

Events that fire this event:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - via option 2 "We wish to manage our rented fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.211.md) (`enclave.211`) - via option 2 "We wish to manage our rented fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`) - via option 2 "We wish to manage our rented fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.245.md) (`enclave.245`) - via option 2 "We wish to manage our rented fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.250.md) (`enclave.250`) - via option 2 "We wish to manage our rented fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`) - via option 2 "We wish to manage our rented fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.260.md) (`enclave.260`) - via option 2 "We wish to manage our rented fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.265.md) (`enclave.265`) - via option 2 "We wish to manage our rented fleet."

## Triggers (1)

Events this event fires:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.215.md) (`enclave.215`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
