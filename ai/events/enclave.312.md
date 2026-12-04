# enclave.312

- **Type:** Event
- **ID:** `enclave.312`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.312](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.312)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `overlord_enclaves_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"adopted_amoeba"* is set
- **Target "salvager enclave system":**
  - **Any System Ambient Object:**
    - Has Ambient Object Flag: Salvager Debris Field

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "salvager enclave system":**
  - **Random System Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Salvager Debris Field
    - Remember this as target *"salvager_debris_field"*
- **Create a new fleet:**
  - Name: Bubs
  - **Effect:**
    - Transfer ownership to: The root scope
    - **Create a new ship:**
      - Name: Bubs
      - Design: NAME Large Space Organism Teal
      - Prefix: **no**
      - Upgradable: **no**
      - **Effect:**
        - Set ship flag *"salvager_amoeba_ship"*
    - **Set Location:**
      - **Target:** event_target:salvager_debris_field
    - Set Fleet Stance: Passive
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
- Set country flag *"adopted_amoeba"*

## Triggered By (1)

Events that fire this event:

- [`enclave.311`](https://www.stnewhorizons.org/ai/events/enclave.311.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md)
- depth 1: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.310.md) (`enclave.310`)
- depth 3: [`enclave.311`](https://www.stnewhorizons.org/ai/events/enclave.311.md)
- depth 4: [`enclave.312`](https://www.stnewhorizons.org/ai/events/enclave.312.md) <- **this event**

## Flags set by this event

`adopted_amoeba`, `salvager_amoeba_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
