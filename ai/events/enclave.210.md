# \[mercenary_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.210`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.210](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.210)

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

Excellent! Recruiting a \[mercenary_enclave_country.GetName\] fleet is always the right choice. Our forces are amongst the best-trained and most disciplined in the galaxy, and our tech is cutting edge. Pirates, insurgents, and any other rabble you might have recourse to deal with will soon learn to show respect.

Additionally, each of our fleets comes with a battle-proven Commander at no extra charge. Adept in all facets of interstellar warfare, they will surely lead your forces to victory.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "mercenary enclave country":**
  - **If the following is true:**
    - **Count Owned Leader:**
      - `count = 0`
      - **Where:**
        - Is Stnh Commander: **yes**
  - **Then do:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:Mercenary Enclave Species
      - Name:
      - +3 Skill
      - **Traits:**
        - Trait: Mercenary Warrior
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - Remember this as target *"mercenary_admiral"*
    - Set Immortal: **yes**
  - **Ordered Controlled Fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - Is Leased: **no**
    - +0 Position
    - Order By: Trigger:Fleet Power
    - Remember this as target *"mercenary_fleet"*
    - Assign leader: Target "mercenary admiral"
    - **Rename:**
      - Key: NAME Mercenary Fleet
      - Variable String: \[Event Target:Mercenary Enclave Country.GetName\]
    - **Set Fleet Settings:**
      - Can Change Leader: **no**
- Run In Ai Mode: **yes**

## Options (3)

1. We'd like to discuss another matter.
2. It's a deal!
3. Goodbye.

## Option 1 of 3: We'd like to discuss another matter.

Button text key: `enclave.215.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

## Option 2 of 3: It's a deal!

Button text key: `DEAL`

**Tooltip:** *Opinion: +15* (key `opinion15`)

### Effects

- **Ai Trade Facility:**
  - Offer Hire Mercenary Fleet: **yes**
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
      - Set country flag *"mercenary_enclave_rented_fleet"*
      - **Target "mercenary enclave country":**
        - **Add Trust:**
          - Who: Root
          - `amount = 15`
  - **Allow:**
    - **Can Afford Special Offer:**
      - **Target:** event_target:mercenary_enclave_country
- ***Behind the scenes:***
  - Trigger event [enclave.211](https://www.stnewhorizons.org/ai/events/enclave.211.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.211.md) (`enclave.211`)

### Flags set

`mercenary_enclave_rented_fleet`

## Option 3 of 3: Goodbye.

Button text key: `GOODBYE`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Set country flag *"mercenary_enclave_diplomacy_engaged"*

## Triggered By (8)

Events that fire this event:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - via option 1 "We wish to rent a fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.211.md) (`enclave.211`) - via option 1 "We wish to rent a fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`) - via option 1 "We wish to rent a fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.245.md) (`enclave.245`) - via option 1 "We wish to rent a fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.250.md) (`enclave.250`) - via option 1 "We wish to rent a fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`) - via option 1 "We wish to rent a fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.260.md) (`enclave.260`) - via option 1 "We wish to rent a fleet."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.265.md) (`enclave.265`) - via option 1 "We wish to rent a fleet."

## Triggers (2)

Events this event fires:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - from option 1
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.211.md) (`enclave.211`) - from option 2

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.210.md) (`enclave.210`) <- **this event**

## Flags set by this event

`mercenary_enclave_rented_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
