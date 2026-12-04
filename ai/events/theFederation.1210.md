# Transfer Starbase

- **Type:** Event
- **ID:** `theFederation.1210`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1210](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1210)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Transfer Starbase (text key `theFederation.1210.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_mechanics.txt`

## Description

Transferring our primary Starbase to the control of \[Root.GetName\] is a major step, we place the ability to defend \[selected_member_world.capital_scope.GetName\] into the direct responsibility of Starfleet, this is a huge risk for us, but we trust Starfleet, please ensure the safety of our citizens. We would also require compensation in order to build a new Shipyard to ensure that we can continue to construct ships.

## Options (2)

1. Transfer Starbase to Starfleet.
2. Back.

## Option 1 of 2: Transfer Starbase to Starfleet.

Button text key: `theFederation.1210.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 1499
- Has Unity: Amount: more than 2499

### Effects

- Gain Influence -1500, Unity -2500
- **Response text:** We are grateful for this boost to our technology, the Federation is truly a generous state.
- ***Behind the scenes:***
  - **Target "selected member world":**
    - **Add Trust:**
      - Who: Root
      - `amount = -15`
    - Set country flag *"ufp_starfleet_run_starbase"*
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
        - **Starbase:**
          - Transfer ownership to: Target "united federation of planets"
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
                - Prefix: **no**
              - **Set Location:**
                - **Target:** event_target:selected_member_world.capital_scope
                - +10 Distance
              - Set fleet flag *"ufp_member_world_shipyard"*

### Flags set

`ufp_member_world_shipyard`, `ufp_starfleet_run_starbase`

## Option 2 of 2: Back.

Button text key: `theFederation.170.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_council.102](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md)
- **For every country:**
  - **Where:**
    - Country flag *"selected_member_world"* is set
  - Remove country flag *"selected_member_world"*

### Triggers events

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)

## Triggered By (1)

Events that fire this event:

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) - via option 5 "Transfer Starbase."

## Triggers (1)

Events this event fires:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - from option 2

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
- depth 10: [Transfer Starbase](https://www.stnewhorizons.org/ai/events/theFederation.1210.md) (`theFederation.1210`) <- **this event**

## Flags set by this event

`ufp_member_world_shipyard`, `ufp_starfleet_run_starbase`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
