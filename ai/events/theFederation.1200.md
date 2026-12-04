# Manage Member World

- **Type:** Event
- **ID:** `theFederation.1200`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1200](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Manage Member World (text key `theFederation.1200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationFlag` ([image](https://www.stnewhorizons.org/pictures/federationFlag.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

Federation Member Worlds stand ready to attend the Federation council session to discuss a number of options with the Federation Council and Starfleet Command.

Please invite a member world.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Country type is **Ufp Member World**
    - **None of these:**
      - Country flag *"member_world_management_cooldown"* is set
      - Country flag *"member_world_seen_already"* is set
  - Set country flag *"member_world_manage_01"* (1 days)
  - Set country flag *"member_world_seen_already"* (30 days)
  - Remember this as target *"member_world_manage_01"*
- **Random Subject:**
  - **Where:**
    - Country type is **Ufp Member World**
    - **None of these:**
      - Country flag *"member_world_manage_01"* is set
      - Country flag *"member_world_manage_03"* is set
      - Country flag *"member_world_manage_04"* is set
      - Country flag *"member_world_manage_05"* is set
      - Country flag *"member_world_management_cooldown"* is set
      - Country flag *"member_world_seen_already"* is set
  - Set country flag *"member_world_manage_02"* (1 days)
  - Set country flag *"member_world_seen_already"* (30 days)
  - Remember this as target *"member_world_manage_02"*
- **Random Subject:**
  - **Where:**
    - Country type is **Ufp Member World**
    - **None of these:**
      - Country flag *"member_world_manage_01"* is set
      - Country flag *"member_world_manage_02"* is set
      - Country flag *"member_world_manage_04"* is set
      - Country flag *"member_world_manage_05"* is set
      - Country flag *"member_world_management_cooldown"* is set
      - Country flag *"member_world_seen_already"* is set
  - Set country flag *"member_world_manage_03"* (1 days)
  - Set country flag *"member_world_seen_already"* (30 days)
  - Remember this as target *"member_world_manage_03"*
- **Random Subject:**
  - **Where:**
    - Country type is **Ufp Member World**
    - **None of these:**
      - Country flag *"member_world_manage_01"* is set
      - Country flag *"member_world_manage_03"* is set
      - Country flag *"member_world_manage_02"* is set
      - Country flag *"member_world_manage_05"* is set
      - Country flag *"member_world_management_cooldown"* is set
      - Country flag *"member_world_seen_already"* is set
  - Set country flag *"member_world_manage_04"* (1 days)
  - Set country flag *"member_world_seen_already"* (30 days)
  - Remember this as target *"member_world_manage_04"*
- **Random Subject:**
  - **Where:**
    - Country type is **Ufp Member World**
    - **None of these:**
      - Country flag *"member_world_manage_01"* is set
      - Country flag *"member_world_manage_03"* is set
      - Country flag *"member_world_manage_04"* is set
      - Country flag *"member_world_manage_02"* is set
      - Country flag *"member_world_management_cooldown"* is set
      - Country flag *"member_world_seen_already"* is set
  - Set country flag *"member_world_manage_05"* (1 days)
  - Set country flag *"member_world_seen_already"* (30 days)
  - Remember this as target *"member_world_manage_05"*

## Options (7)

1. Invite \[member_world_manage_01.GetName\].
2. Invite \[member_world_manage_02.GetName\].
3. Invite \[member_world_manage_03.GetName\].
4. Invite \[member_world_manage_04.GetName\].
5. Invite \[member_world_manage_05.GetName\].
6. Request a revised list.
7. Back.

## Option 1 of 7: Invite \[member_world_manage_01.GetName\].

Button text key: `theFederation.1200.a`

### Requires

The option can only be picked if:

- **For any country where:**
  - Country flag *"member_world_manage_01"* is set

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"member_world_manage_01"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"member_world_manage_01"* is set
  - Set country flag *"selected_member_world"* (30 days)
  - Remember this as target *"selected_member_world"*
- ***Behind the scenes:***
  - Trigger event [theFederation.1201](https://www.stnewhorizons.org/ai/events/theFederation.1201.md)

### Triggers events

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)

### Flags set

`selected_member_world`

## Option 2 of 7: Invite \[member_world_manage_02.GetName\].

Button text key: `theFederation.1200.b`

### Requires

The option can only be picked if:

- **For any country where:**
  - Country flag *"member_world_manage_02"* is set

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"member_world_manage_02"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"member_world_manage_02"* is set
  - Set country flag *"selected_member_world"* (30 days)
  - Remember this as target *"selected_member_world"*
- ***Behind the scenes:***
  - Trigger event [theFederation.1201](https://www.stnewhorizons.org/ai/events/theFederation.1201.md)

### Triggers events

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)

### Flags set

`selected_member_world`

## Option 3 of 7: Invite \[member_world_manage_03.GetName\].

Button text key: `theFederation.1200.c`

### Requires

The option can only be picked if:

- **For any country where:**
  - Country flag *"member_world_manage_03"* is set

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"member_world_manage_03"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"member_world_manage_03"* is set
  - Set country flag *"selected_member_world"* (30 days)
  - Remember this as target *"selected_member_world"*
- ***Behind the scenes:***
  - Trigger event [theFederation.1201](https://www.stnewhorizons.org/ai/events/theFederation.1201.md)

### Triggers events

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)

### Flags set

`selected_member_world`

## Option 4 of 7: Invite \[member_world_manage_04.GetName\].

Button text key: `theFederation.1200.d`

### Requires

The option can only be picked if:

- **For any country where:**
  - Country flag *"member_world_manage_04"* is set

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"member_world_manage_04"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"member_world_manage_04"* is set
  - Set country flag *"selected_member_world"* (30 days)
  - Remember this as target *"selected_member_world"*
- ***Behind the scenes:***
  - Trigger event [theFederation.1201](https://www.stnewhorizons.org/ai/events/theFederation.1201.md)

### Triggers events

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)

### Flags set

`selected_member_world`

## Option 5 of 7: Invite \[member_world_manage_05.GetName\].

Button text key: `theFederation.1200.e`

### Requires

The option can only be picked if:

- **For any country where:**
  - Country flag *"member_world_manage_05"* is set

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"member_world_manage_05"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"member_world_manage_05"* is set
  - Set country flag *"selected_member_world"* (30 days)
  - Remember this as target *"selected_member_world"*
- ***Behind the scenes:***
  - Trigger event [theFederation.1201](https://www.stnewhorizons.org/ai/events/theFederation.1201.md)

### Triggers events

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)

### Flags set

`selected_member_world`

## Option 6 of 7: Request a revised list.

Button text key: `theFederation.170.e`

### Requires

The option can only be picked if:

- **For any country where:**
  - Country type is **Ufp Member World**
  - **None of these:**
    - Country flag *"member_world_seen_already"* is set

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"member_world_manage_01"* is set
    - Remove country flag *"member_world_manage_01"*
  - **For every country:**
    - **Where:**
      - Country flag *"member_world_manage_02"* is set
    - Remove country flag *"member_world_manage_02"*
  - **For every country:**
    - **Where:**
      - Country flag *"member_world_manage_03"* is set
    - Remove country flag *"member_world_manage_03"*
  - **For every country:**
    - **Where:**
      - Country flag *"member_world_manage_04"* is set
    - Remove country flag *"member_world_manage_04"*
  - **For every country:**
    - **Where:**
      - Country flag *"member_world_manage_05"* is set
    - Remove country flag *"member_world_manage_05"*
  - Trigger event [theFederation.1200](https://www.stnewhorizons.org/ai/events/theFederation.1200.md)

### Triggers events

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1200.md) (`theFederation.1200`)

## Option 7 of 7: Back.

Button text key: `theFederation.170.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_council.102](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md)
- **For every country:**
  - **Where:**
    - Country flag *"member_world_manage_01"* is set
  - Remove country flag *"member_world_manage_01"*
- **For every country:**
  - **Where:**
    - Country flag *"member_world_manage_02"* is set
  - Remove country flag *"member_world_manage_02"*
- **For every country:**
  - **Where:**
    - Country flag *"member_world_manage_03"* is set
  - Remove country flag *"member_world_manage_03"*
- **For every country:**
  - **Where:**
    - Country flag *"member_world_manage_04"* is set
  - Remove country flag *"member_world_manage_04"*
- **For every country:**
  - **Where:**
    - Country flag *"member_world_manage_05"* is set
  - Remove country flag *"member_world_manage_05"*
- **For every country:**
  - **Where:**
    - Country flag *"member_world_seen_already"* is set
  - Remove country flag *"member_world_seen_already"*
- **For every country:**
  - **Where:**
    - Country flag *"selected_member_world"* is set
  - Remove country flag *"selected_member_world"*

### Triggers events

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)

## Triggered By (2)

Events that fire this event:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - via option 2 "Manage Member Worlds."
- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1200.md) (`theFederation.1200`) - via option 6 "Request a revised list."

## Triggers (3)

Events this event fires:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - from option 7
- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1200.md) (`theFederation.1200`) - from option 6
- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1200.md) (`theFederation.1200`) <- **this event**

## Flags set by this event

`member_world_manage_01`, `member_world_manage_02`, `member_world_manage_03`, `member_world_manage_04`, `member_world_manage_05`, `member_world_seen_already`, `selected_member_world`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
