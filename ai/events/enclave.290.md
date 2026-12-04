# Commandeered Fleet Arrives.

- **Type:** Event
- **ID:** `enclave.290`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.290](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.290)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** Commandeered Fleet Arrives. (text key `enclave.290.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_mercenary_fleet` ([image](https://www.stnewhorizons.org/pictures/mercenary_fleet.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

The Mercenary Fleet that we commandeered from our enclave is awaiting orders.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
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
  - **Ordered Controlled Fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - Is Leased: **no**
    - +0 Position
    - Order By: Trigger:Fleet Power
    - Remember this as target *"mercenary_fleet"*
    - Assign leader: Target "mercenary admiral"
  - Remove country flag *"fleet_commandeered"*
  - **Target "mercenary fleet":**
    - **Give Fleet:**
      - Controller: Root
      - `days = 3600`
    - **Set Timed Fleet Flag:**
      - Flag: Fleet On Loan
      - *@root = true*
      - `days = 3600`
- Set country flag *"mercenary_enclave_rented_fleet"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

## Triggered By (1)

Events that fire this event:

- [`enclave.289`](https://www.stnewhorizons.org/ai/events/enclave.289.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 36 events linked by triggering. Chain start: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`sth_start.14`](https://www.stnewhorizons.org/ai/events/sth_start.14.md)
- depth 1: [Mercenary Enclave Foundation](https://www.stnewhorizons.org/ai/events/enclave.2.md) (`enclave.2`)
- depth 2: [`enclave.21`](https://www.stnewhorizons.org/ai/events/enclave.21.md)
- depth 3: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.205.md) (`enclave.205`)
- depth 4: [\[mercenary_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.285.md) (`enclave.285`)
- depth 5: [`enclave.289`](https://www.stnewhorizons.org/ai/events/enclave.289.md)
- depth 6: [Commandeered Fleet Arrives.](https://www.stnewhorizons.org/ai/events/enclave.290.md) (`enclave.290`) <- **this event**

## Flags set by this event

`fleet_on_loan`, `mercenary_enclave_rented_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
