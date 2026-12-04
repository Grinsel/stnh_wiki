# Upgrade a Starbase

- **Type:** Event
- **ID:** `theFederation.1203`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1203](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1203)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Upgrade a Starbase (text key `theFederation.1203.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_mechanics.txt`

## Description

We understand that Starfleet and the Federation require a strong military presence, our Starbase facilities are available to you.

Should you wish to provide United Federation of Planet's resources to help us upgrade the station it would be appreciated.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"selected_member_world"* is set
  - Remember this as target *"selected_member_world"*
  - **Random Owned Starbase:**
    - **Where:**
      - Has Starbase Size: Outpost OR Has Starbase Size: Starbase (Level I) OR Has Starbase Size: Starbase (Level II) OR Has Starbase Size: Starbase (Level III)
    - Remember this as target *"targeted_starbase"*

## Options (6)

1. Upgrade to Starbase Level I.
2. Upgrade to Starbase Level II.
3. Upgrade to Starbase Level III.
4. Upgrade to Starbase Level IV.
5. Upgrade to Starbase Level IV.
6. Back.

## Option 1 of 6: Upgrade to Starbase Level I.

Button text key: `theFederation.1203.a`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 200
- **Resource Stockpile Compare:**
  - Resource: Alloys
  - Value: more than 249

### Shows if

The option is only shown if:

- **Target "targeted starbase":**
  - Has Starbase Size: Outpost
- Has researched **Starbase Construction**

### Effects

- Gain Influence -200, Alloys -250
- Set country flag *"member_world_management_cooldown"* (2000 days)
- **Target "selected member world":**
  - **Give Technology:**
    - Tech: Starbase Construction
- **Target "targeted starbase":**
  - Set starbase size: **Starbase (Level I)**

### Flags set

`member_world_management_cooldown`

## Option 2 of 6: Upgrade to Starbase Level II.

Button text key: `theFederation.1203.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 250
- **Resource Stockpile Compare:**
  - Resource: Duranium Plates
  - Value: more than 74

### Shows if

The option is only shown if:

- **Target "targeted starbase":**
  - Has Starbase Size: Starbase (Level I)
- Has researched **Large Scale Space Manufacturing**

### Effects

- Gain Influence -250, Duranium Plates -75
- Set country flag *"member_world_management_cooldown"* (2000 days)
- **Target "selected member world":**
  - **Give Technology:**
    - Tech: Large Scale Space Manufacturing
- **Target "targeted starbase":**
  - Set starbase size: **Starbase (Level II)**

### Flags set

`member_world_management_cooldown`

## Option 3 of 6: Upgrade to Starbase Level III.

Button text key: `theFederation.1203.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 300
- **Resource Stockpile Compare:**
  - Resource: Duranium Plates
  - Value: more than 249

### Shows if

The option is only shown if:

- **Target "targeted starbase":**
  - Has Starbase Size: Starbase (Level II)
- Has researched **Planetary Scale Construction**

### Effects

- Gain Influence -300, Duranium Plates -250
- Set country flag *"member_world_management_cooldown"* (2000 days)
- **Target "selected member world":**
  - **Give Technology:**
    - Tech: Planetary Scale Construction
- **Target "targeted starbase":**
  - Set starbase size: **Starbase (Level III)**

### Flags set

`member_world_management_cooldown`

## Option 4 of 6: Upgrade to Starbase Level IV.

Button text key: `theFederation.1203.d`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 350
- **Resource Stockpile Compare:**
  - Resource: Duranium Plates
  - Value: more than 499

### Shows if

The option is only shown if:

- **Target "targeted starbase":**
  - Has Starbase Size: Starbase (Level III)
- Has researched **Advanced Starbase Construction Methods**

### Effects

- Gain Influence -350, Duranium Plates -500
- Set country flag *"member_world_management_cooldown"* (2000 days)
- **Target "selected member world":**
  - **Give Technology:**
    - Tech: Advanced Starbase Construction Methods
- **Target "targeted starbase":**
  - Set starbase size: **Starbase (Level IV)**

### Flags set

`member_world_management_cooldown`

## Option 5 of 6: Upgrade to Starbase Level IV.

Button text key: `theFederation.1203.d`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 400
- **Resource Stockpile Compare:**
  - Resource: Duranium Plates
  - Value: more than 499

### Shows if

The option is only shown if:

- **Target "targeted starbase":**
  - Has Starbase Size: Starbase (Level IV)
- Has researched **Advanced Starbase Construction Methods**

### Effects

- Gain Influence -400, Duranium Plates -500
- Set country flag *"member_world_management_cooldown"* (2000 days)
- **Target "selected member world":**
  - **Give Technology:**
    - Tech: Advanced Starbase Construction Methods
- **Target "targeted starbase":**
  - Set starbase size: **Starbase (Level IV)**

### Flags set

`member_world_management_cooldown`

## Option 6 of 6: Back.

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

## Triggered By (1)

Events that fire this event:

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) - via option 2 "Upgrade a Starbase."

## Triggers (1)

Events this event fires:

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) - from option 6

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
- depth 11: [Upgrade a Starbase](https://www.stnewhorizons.org/ai/events/theFederation.1203.md) (`theFederation.1203`) <- **this event**

## Flags set by this event

`member_world_management_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
