# Transfer a Starfleet Fleet

- **Type:** Event
- **ID:** `theFederation.1202`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1202](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1202)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Transfer a Starfleet Fleet (text key `theFederation.1202.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_mechanics.txt`

## Description

We welcome any additional aid that you can provide \[selected_member_world.GetName\], but rest assured all our fleets will come to the aid of the Federation should it be required.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"selected_member_world"* is set
  - Remember this as target *"selected_member_world"*
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
  - Remember this as target *"fleetChoice1"*
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - **None of these:**
      - Target "fleetChoice1" exists AND Is the same as Target "fleetChoice1"
  - Remember this as target *"fleetChoice2"*
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - **None of these:**
      - Target "fleetChoice1" exists AND Is the same as Target "fleetChoice1"
      - Target "fleetChoice2" exists AND Is the same as Target "fleetChoice2"
  - Remember this as target *"fleetChoice3"*

## Options (5)

1. Transfer \[fleetChoice1.GetName\].
2. Transfer \[fleetChoice2.GetName\].
3. Transfer \[fleetChoice3.GetName\].
4. Request a revised list.
5. Back.

## Option 1 of 5: Transfer \[fleetChoice1.GetName\].

Button text key: `theFederation.1202.a`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 199
- **Resource Stockpile Compare:**
  - Resource: Unity
  - Value: more than 249

### Shows if

The option is only shown if:

- Target "fleetChoice1" exists

### Effects

- Set country flag *"member_world_management_cooldown"* (2000 days)
- Gain Influence -200, Unity -250
- ***Behind the scenes:***
  - **Target "fleetChoice1":**
    - Set fleet flag *"member_world_acquired_fleet"*
    - Set Location: Event Target:Selected Member World.Capital Scope
    - Transfer ownership to: Target "selected member world"

### Flags set

`member_world_acquired_fleet`, `member_world_management_cooldown`

## Option 2 of 5: Transfer \[fleetChoice2.GetName\].

Button text key: `theFederation.1202.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 199
- **Resource Stockpile Compare:**
  - Resource: Unity
  - Value: more than 249

### Shows if

The option is only shown if:

- Target "fleetChoice2" exists

### Effects

- Gain Influence -200, Unity -250
- Set country flag *"member_world_management_cooldown"* (2000 days)
- ***Behind the scenes:***
  - **Target "fleetChoice2":**
    - Set fleet flag *"member_world_acquired_fleet"*
    - Set Location: Event Target:Selected Member World.Capital Scope
    - Transfer ownership to: Target "selected member world"

### Flags set

`member_world_acquired_fleet`, `member_world_management_cooldown`

## Option 3 of 5: Transfer \[fleetChoice3.GetName\].

Button text key: `theFederation.1202.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 199
- **Resource Stockpile Compare:**
  - Resource: Unity
  - Value: more than 249

### Shows if

The option is only shown if:

- Target "fleetChoice3" exists

### Effects

- Gain Influence -200, Unity -250
- Set country flag *"member_world_management_cooldown"* (2000 days)
- ***Behind the scenes:***
  - **Target "fleetChoice3":**
    - Set fleet flag *"member_world_acquired_fleet"*
    - Set Location: Event Target:Selected Member World.Capital Scope
    - Transfer ownership to: Target "selected member world"

### Flags set

`member_world_acquired_fleet`, `member_world_management_cooldown`

## Option 4 of 5: Request a revised list.

Button text key: `theFederation.170.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1202](https://www.stnewhorizons.org/ai/events/theFederation.1202.md)

### Triggers events

- [Transfer a Starfleet Fleet](https://www.stnewhorizons.org/ai/events/theFederation.1202.md) (`theFederation.1202`)

## Option 5 of 5: Back.

Button text key: `theFederation.170.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1201](https://www.stnewhorizons.org/ai/events/theFederation.1201.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"selected_member_world"* is set
  - Remove country flag *"selected_member_world"*

### Triggers events

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)

## Triggered By (2)

Events that fire this event:

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) - via option 1 "Transfer a Fleet."
- [Transfer a Starfleet Fleet](https://www.stnewhorizons.org/ai/events/theFederation.1202.md) (`theFederation.1202`) - via option 4 "Request a revised list."

## Triggers (2)

Events this event fires:

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) - from option 5
- [Transfer a Starfleet Fleet](https://www.stnewhorizons.org/ai/events/theFederation.1202.md) (`theFederation.1202`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 10: [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)
- depth 11: [Transfer a Starfleet Fleet](https://www.stnewhorizons.org/ai/events/theFederation.1202.md) (`theFederation.1202`) <- **this event**

## Flags set by this event

`member_world_acquired_fleet`, `member_world_management_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
