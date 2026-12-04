# enclave.21

- **Type:** Event
- **ID:** `enclave.21`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.21](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.21)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `overlord_enclaves_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remember this as target *"mercenary_enclave_creator"*
- **The leader:**
  - **The species:**
    - Remember this as target *"mercenary_enclave_species"*
  - Exile leader as: mercenary_enclave_leader
  - Remember this as target *"mercenary_enclave_leader"*
- **The star system:**
  - Set star flag *"enclave"*
  - Set star flag *"mercenary_enclave_system"*
  - **If the following is true:**
    - **Count System Planet:**
      - **Where:**
        - Is Asteroid: **yes**
      - Count: fewer than 1
  - **Then do:**
    - **Random System Planet:**
      - **Where:**
        - Is Moon: **yes**
      - Remember this as target *"mercenary_enclave_planet"*
      - Set Carrier Flag: Mercenary Enclave Planet
  - **Otherwise:**
    - **Random System Planet:**
      - **Where:**
        - Is Asteroid: **yes**
      - Remember this as target *"mercenary_enclave_planet"*
      - Set Carrier Flag: Mercenary Enclave Planet
- **If the following is true:**
  - **The owner:**
    - Country flag *"orion_free_states"* is set
- **Then do:**
  - **Create Orion Enclave Country:**
    - INHERITED ETHIC: Materialist
- **Otherwise, if:**
  - **The owner:**
    - Is Materialist
- **Then do:**
  - **Create Mercenary Enclave Country:**
    - INHERITED ETHIC: Materialist
- **Otherwise, if:**
  - **The owner:**
    - Is Xenophobe
- **Then do:**
  - **Create Mercenary Enclave Country:**
    - INHERITED ETHIC: Xenophobe
- **Otherwise, if:**
  - **The owner:**
    - Is Authoritarian
- **Then do:**
  - **Create Mercenary Enclave Country:**
    - INHERITED ETHIC: Authoritarian
- **Otherwise, if:**
  - **The owner:**
    - Is Egalitarian
- **Then do:**
  - **Create Mercenary Enclave Country:**
    - INHERITED ETHIC: Egalitarian
- **Otherwise:**
  - **Create Mercenary Enclave Country:**
    - INHERITED ETHIC: Xenophile
- **Target "mercenary enclave country":**
  - **Copy Techs From:**
    - **Target:** event_target:mercenary_enclave_creator
  - **Start Situation:**
    - Type: Mercenary Dividends
    - **Target:** root
  - Set country flag *"created_by"*
  - *@event_target = true*
  - `mercenary_enclave_creator = true`
  - **Add Trust:**
    - Who: Event Target:Mercenary Enclave Creator
    - `amount = 30`
  - **If the following is true:**
    - Is Active Resolution: Security Contractors
  - **Then do:**
    - Apply modifier **"Naval Capacity from Resolutions"**
  - **If the following is true:**
    - Is Active Resolution: High Consequence Protection
  - **Then do:**
    - Apply modifier **"Naval Capacity from Resolutions"**
  - **If the following is true:**
    - Is Active Resolution: Neutral Defenders
  - **Then do:**
    - Apply modifier **"Naval Capacity from Resolutions"**
  - **If the following is true:**
    - Is Active Resolution: Galactic Risk Management
  - **Then do:**
    - Apply modifier **"Naval Capacity from Resolutions"**
  - **If the following is true:**
    - Is Active Resolution: Corporate Peacekeeping
  - **Then do:**
    - Apply modifier **"Naval Capacity from Resolutions"**
- **The owner:**
  - Apply modifier **"Enclaves Created"** for multiplier: value:created_merc_number
- Transfer ownership to: Target "mercenary enclave country"

## After Effects

Executed after the player has picked an option (whichever it is):

- **Target "mercenary enclave creator":**
  - Trigger event [enclave.205](https://www.stnewhorizons.org/ai/events/enclave.205.md)
- **Target "mercenary enclave country":**
  - Trigger event [enclave.22](https://www.stnewhorizons.org/ai/events/enclave.22.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`) - via option 1 "It's a deal!", option 2 "It's a deal!", option 4 "It's a deal!"

## Triggers (2)

Events this event fires:

- [`enclave.22`](https://www.stnewhorizons.org/ai/events/enclave.22.md) - from the event's own effects (not a specific option)
- [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md) <- **this event**

## Flags set by this event

`created_by`, `enclave`, `mercenary_enclave_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
