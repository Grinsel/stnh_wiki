# Manage Member World

- **Type:** Event
- **ID:** `theFederation.1201`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1201](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Manage Member World (text key `theFederation.1201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_mechanics.txt`

## Description

Greetings \[Root.GetLeaderTitle\] \[Root.GetLeaderName\], I am \[selected_member_world.leader.GetName\] from \[selected_member_world.GetName\] how may we assist the Federation today?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"selected_member_world"* is set
  - Remember this as target *"selected_member_world"*

## Options (12)

1. Transfer a Fleet.
2. Upgrade a Starbase.
3. Upgrade Fleet Potential.
4. Tactical Advice.
5. Transfer Starbase.
6. Rebuild Shipyard.
7. Share Technology.
8. Remove Branch Offices.
9. Fund Buildings.
10. Remove this Member Worlds Fleets.
11. The Barzan Wormhole.
12. Back.

## Option 1 of 12: Transfer a Fleet.

Button text key: `theFederation.1201.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1202](https://www.stnewhorizons.org/ai/events/theFederation.1202.md)
  - **For every country:**
    - **Where:**
      - Country flag *"member_world_manage_01"* is set
    - Remove country flag *"member_world_manage_01"*
  - **For every owned fleet:**
    - **Where:**
      - Fleet flag *"ufp_gift_fleet_seen_already"* is set
    - Remove fleet flag *"ufp_gift_fleet_seen_already"*

### Triggers events

- [Transfer a Starfleet Fleet](https://www.stnewhorizons.org/ai/events/theFederation.1202.md) (`theFederation.1202`)

## Option 2 of 12: Upgrade a Starbase.

Button text key: `theFederation.1201.b`

### Requires

The option can only be picked if:

- **Target "selected member world":**
  - **Not:** Has Megastructure: Major Shipyard

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1203](https://www.stnewhorizons.org/ai/events/theFederation.1203.md)

### Triggers events

- [Upgrade a Starbase](https://www.stnewhorizons.org/ai/events/theFederation.1203.md) (`theFederation.1203`)

## Option 3 of 12: Upgrade Fleet Potential.

Button text key: `theFederation.1201.c`

### Shows if

The option is only shown if:

- **Target "selected member world":**
  - **Not:** Has active modifier **Federation Fleet Size Upgrade V**

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1205](https://www.stnewhorizons.org/ai/events/theFederation.1205.md)

### Triggers events

- [Upgrade Fleet Potential](https://www.stnewhorizons.org/ai/events/theFederation.1205.md) (`theFederation.1205`)

## Option 4 of 12: Tactical Advice.

Button text key: `theFederation.1201.d`

### Requires

The option can only be picked if:

- Is at war

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1207](https://www.stnewhorizons.org/ai/events/theFederation.1207.md)

### Triggers events

- [Seek Tactical Support](https://www.stnewhorizons.org/ai/events/theFederation.1207.md) (`theFederation.1207`)

## Option 5 of 12: Transfer Starbase.

Button text key: `theFederation.1201.f`

### Requires

The option can only be picked if:

- **Target "selected member world":**
  - **None of the following:**
    - **For any owned fleet where:**
      - Fleet flag *"ufp_member_world_shipyard"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1210](https://www.stnewhorizons.org/ai/events/theFederation.1210.md)

### Triggers events

- [Transfer Starbase](https://www.stnewhorizons.org/ai/events/theFederation.1210.md) (`theFederation.1210`)

## Option 6 of 12: Rebuild Shipyard.

Button text key: `theFederation.1201.g`

### Requires

The option can only be picked if:

- **Target "selected member world":**
  - **None of the following:**
    - **For any owned fleet where:**
      - Fleet flag *"ufp_member_world_shipyard"* is set

### Shows if

The option is only shown if:

- **Target "selected member world":**
  - Country flag *"ufp_starfleet_run_starbase"* is set

### Effects

- ***Behind the scenes:***
  - **Target "selected member world.capital scope":**
    - **The star system:**
      - **Every Fleet In System:**
        - **Where:**
          - Ship size is **Federation Member World Shipyard**
          - **The owner:**
            - Is the same as The root scope
        - **If the following is true:**
          - **Target "selected member world":**
            - **For any owned fleet where:**
              - Fleet flag *"ufp_member_world_shipyard"* is set
        - **Then do:**
          - Delete Fleet: This
        - **Otherwise:**
          - Transfer ownership to: Target "selected member world"
          - Set fleet flag *"ufp_member_world_shipyard"*
      - **If the following is true:**
        - **None of the following:**
          - **Target "selected member world":**
            - **For any owned fleet where:**
              - Fleet flag *"ufp_member_world_shipyard"* is set
      - **Then do:**
        - **Create a new fleet:**
          - Name: Federation Member World Shipyard
          - **Settings:**
            - Spawn Debris: **no**
            - Uses Naval Capacity: **no**
            - Can Change Composition: **no**
            - Can Change Leader: **no**
          - **Effect:**
            - Transfer ownership to: Target "selected member world"
            - **Create Ship Design:**
              - Design: Shipyard
            - **Create a new ship:**
              - Name: Federation Member World Shipyard
              - Design: Shipyard
              - Graphical Culture: In Federation
              - Prefix: **no**
            - **Set Location:**
              - **Target:** event_target:selected_member_world.capital_scope
              - +10 Distance
            - Set fleet flag *"ufp_member_world_shipyard"*

### Flags set

`ufp_member_world_shipyard`

## Option 7 of 12: Share Technology.

Button text key: `theFederation.1201.e`

### Requires

The option can only be picked if:

- **Not:** Country flag *"updating_databanks"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1208](https://www.stnewhorizons.org/ai/events/theFederation.1208.md)

### Triggers events

- [Share Technology](https://www.stnewhorizons.org/ai/events/theFederation.1208.md) (`theFederation.1208`)

## Option 8 of 12: Remove Branch Offices.

Button text key: `theFederation.1201.h`

### Requires

The option can only be picked if:

- **Target "selected member world.capital scope":**
  - Corporate Branch Office: **yes**

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1212](https://www.stnewhorizons.org/ai/events/theFederation.1212.md)

### Triggers events

- [Rid Member World of Crime](https://www.stnewhorizons.org/ai/events/theFederation.1212.md) (`theFederation.1212`)

## Option 9 of 12: Fund Buildings.

Button text key: `theFederation.1201.i`

### Requires

The option can only be picked if:

- Target "selected member world.capital scope" exists
- **Not:** Country flag *"federation_fund_building_cooldown"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1220](https://www.stnewhorizons.org/ai/events/theFederation.1220.md)

### Triggers events

- [Fund Building Development](https://www.stnewhorizons.org/ai/events/theFederation.1220.md) (`theFederation.1220`)

## Option 10 of 12: Remove this Member Worlds Fleets.

Button text key: `theFederation.1201.j`

### Requires

The option can only be picked if:

- Target "selected member world.capital scope" exists

### Effects

- **Target "selected member world":**
  - **For every owned fleet:**
    - **Where:**
      - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **If the following is true:**
      - The leader exists
    - **Then do:**
      - **The leader:**
        - Unassign leader
    - Delete Fleet: This
  - Apply modifier **"Protected by Starfleet"** for -1 days

## Option 11 of 12: The Barzan Wormhole.

Button text key: `STH_warpcapable.5.barz`

### Requires

The option can only be picked if:

- **Not:** Country flag *"barzan_wormhole_bid_yes"* is set

### Shows if

The option is only shown if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 150
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 60
- **Target "selected member world":**
  - Country flag *"barzan_planetary_republic"* is set

### Effects

- **Response text:** The Barzan Wormhole is a spectacular sight, we have little interest in travel, but plenty of interest in Latinum. Will you consider joining the auction?
- Trigger event [STH_warpcapable.50](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) after 2 days (random delay up to 1 days)

### Triggers events

- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`)

## Option 12 of 12: Back.

Button text key: `theFederation.170.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_council.102](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"selected_member_world"* is set
  - Remove country flag *"selected_member_world"*

### Triggers events

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)

## Triggered By (3)

Events that fire this event:

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1200.md) (`theFederation.1200`) - via option 1 "Invite \[member_world_manage_01.GetName\].", option 2 "Invite \[member_world_manage_02.GetName\].", option 3 "Invite \[member_world_manage_03.GetName\].", option 4 "Invite \[member_world_manage_04.GetName\].", option 5 "Invite \[member_world_manage_05.GetName\]."
- [Transfer a Starfleet Fleet](https://www.stnewhorizons.org/ai/events/theFederation.1202.md) (`theFederation.1202`) - via option 5 "Back."
- [Upgrade a Starbase](https://www.stnewhorizons.org/ai/events/theFederation.1203.md) (`theFederation.1203`) - via option 6 "Back."

## Triggers (10)

Events this event fires:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - from option 12
- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`) - from option 11
- [Transfer a Starfleet Fleet](https://www.stnewhorizons.org/ai/events/theFederation.1202.md) (`theFederation.1202`) - from option 1
- [Upgrade a Starbase](https://www.stnewhorizons.org/ai/events/theFederation.1203.md) (`theFederation.1203`) - from option 2
- [Upgrade Fleet Potential](https://www.stnewhorizons.org/ai/events/theFederation.1205.md) (`theFederation.1205`) - from option 3
- [Seek Tactical Support](https://www.stnewhorizons.org/ai/events/theFederation.1207.md) (`theFederation.1207`) - from option 4
- [Share Technology](https://www.stnewhorizons.org/ai/events/theFederation.1208.md) (`theFederation.1208`) - from option 7
- [Transfer Starbase](https://www.stnewhorizons.org/ai/events/theFederation.1210.md) (`theFederation.1210`) - from option 5
- [Rid Member World of Crime](https://www.stnewhorizons.org/ai/events/theFederation.1212.md) (`theFederation.1212`) - from option 8
- [Fund Building Development](https://www.stnewhorizons.org/ai/events/theFederation.1220.md) (`theFederation.1220`) - from option 9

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
- depth 10: [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) <- **this event**

## Flags set by this event

`ufp_member_world_shipyard`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
