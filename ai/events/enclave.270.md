# \[mercenary_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.270`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.270](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.270)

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

Looking to pacify a colony or uproot terrorists? Our planetside support services offer companies of trained professionals, ready to work in challenging and high-risk environments to help you bring order to the galaxy.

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

1. A small contingent of mercenaries.
2. A small force of elite mechanized mercenaries.
3. A sizeable troop of mercenaries.
4. A strike group of elite mechanized mercenaries.
5. A large platoon of mercenaries.
6. We'd like to discuss another matter.

## Option 1 of 6: A small contingent of mercenaries.

Button text key: `enclave.270.a`

**Tooltip:** *These mercenaries are hired indefinitely but have a high upkeep. This force includes 5 Mercenary Armies* (key `small_merc_army_hire`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 600

### Shows if

The option is only shown if:

- **None of the following:**
  - **Target "mercenary enclave country":**
    - Country flag *"small_merc_army_hired"* is set

### Effects

- Large Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - Set country flag *"small_merc_army_hired"* (360 days)
    - **Add Trust:**
      - Who: Root
      - `amount = 5`
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Repeat while:**
        - `count = 5`
        - **Create Army Transport:**
          - Army Type: Mercenaries
          - Army Name: Military Contractors
          - Species: Event Target:Mercenary Enclave Species
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

### Flags set

`small_merc_army_hired`

## Option 2 of 6: A small force of elite mechanized mercenaries.

Button text key: `enclave.270.b`

**Tooltip:** *These mercenaries are hired indefinitely but have a high upkeep. This force includes 5 Mechanized Mercenary Armies* (key `small_mecha_merc_army_hire`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 1200

### Shows if

The option is only shown if:

- **None of the following:**
  - **Target "mercenary enclave country":**
    - Country flag *"small_mecha_merc_army_hired"* is set
- **Target "mercenary enclave country":**
  - Has active modifier **Mercenary Fleet Size Upgrade IV**

### Effects

- Huge Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - Set country flag *"small_mecha_merc_army_hired"* (360 days)
    - **Add Trust:**
      - Who: Root
      - `amount = 10`
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Repeat while:**
        - `count = 5`
        - **Create Army Transport:**
          - Army Type: Mobile Energy Artillery
          - Army Name: Mechawarrior Contractors
          - Species: Event Target:Mercenary Enclave Species
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

### Flags set

`small_mecha_merc_army_hired`

## Option 3 of 6: A sizeable troop of mercenaries.

Button text key: `enclave.270.c`

**Tooltip:** *These mercenaries are hired indefinitely but have a high upkeep. This force includes 10 Mercenary Armies* (key `medium_merc_army_hire`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 1100

### Shows if

The option is only shown if:

- **None of the following:**
  - **Target "mercenary enclave country":**
    - Country flag *"medium_merc_army_hired"* is set

### Effects

- Huge Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - Set country flag *"medium_merc_army_hired"* (540 days)
    - **Add Trust:**
      - Who: Root
      - `amount = 10`
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Repeat while:**
        - `count = 10`
        - **Create Army Transport:**
          - Army Type: Mercenaries
          - Army Name: Military Contractors
          - Species: Event Target:Mercenary Enclave Species
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

### Flags set

`medium_merc_army_hired`

## Option 4 of 6: A strike group of elite mechanized mercenaries.

Button text key: `enclave.270.d`

**Tooltip:** *These mercenaries are hired indefinitely but have a high upkeep. This force includes 10 Mechanized Mercenary Armies* (key `medium_mecha_merc_army_hire`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 2300

### Shows if

The option is only shown if:

- **None of the following:**
  - **Target "mercenary enclave country":**
    - Country flag *"medium_mecha_merc_army_hired"* is set
- **Target "mercenary enclave country":**
  - Has active modifier **Mercenary Fleet Size Upgrade IV**

### Effects

- Gain Energy Credits -2300
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - Set country flag *"medium_mecha_merc_army_hired"* (720 days)
    - **Add Trust:**
      - Who: Root
      - `amount = 15`
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Repeat while:**
        - `count = 10`
        - **Create Army Transport:**
          - Army Type: Mobile Energy Artillery
          - Army Name: Mechawarrior Contractors
          - Species: Event Target:Mercenary Enclave Species
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

### Flags set

`medium_mecha_merc_army_hired`

## Option 5 of 6: A large platoon of mercenaries.

Button text key: `enclave.270.e`

**Tooltip:** *These mercenaries are hired indefinitely but have a high upkeep. This force includes 15 Mercenary Armies* (key `large_merc_army_hire`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 2000

### Shows if

The option is only shown if:

- **None of the following:**
  - **Target "mercenary enclave country":**
    - Country flag *"large_merc_army_hired"* is set

### Effects

- Gain Energy Credits -2000
- ***Behind the scenes:***
  - **Target "mercenary enclave country":**
    - Set country flag *"large_merc_army_hired"* (1080 days)
    - **Add Trust:**
      - Who: Root
      - `amount = 15`
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Repeat while:**
        - `count = 15`
        - **Create Army Transport:**
          - Army Type: Mercenaries
          - Army Name: Military Contractors
          - Species: Event Target:Mercenary Enclave Species
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)

### Triggers events

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)

### Flags set

`large_merc_army_hired`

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

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - via option 5 "We wish to hire ground troops."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.211.md) (`enclave.211`) - via option 5 "We wish to hire ground troops."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.225.md) (`enclave.225`) - via option 5 "We wish to hire ground troops."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.245.md) (`enclave.245`) - via option 5 "We wish to hire ground troops."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.250.md) (`enclave.250`) - via option 5 "We wish to hire ground troops."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.255.md) (`enclave.255`) - via option 5 "We wish to hire ground troops."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.260.md) (`enclave.260`) - via option 5 "We wish to hire ground troops."
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.265.md) (`enclave.265`) - via option 5 "We wish to hire ground troops."

## Triggers (1)

Events this event fires:

- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - from option 1, option 2, option 3, option 4, option 5, option 6

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.270.md) (`enclave.270`) <- **this event**

## Flags set by this event

`large_merc_army_hired`, `medium_mecha_merc_army_hired`, `medium_merc_army_hired`, `small_mecha_merc_army_hired`, `small_merc_army_hired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
