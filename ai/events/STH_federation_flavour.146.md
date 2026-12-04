# Transfer Starbase

- **Type:** Event
- **ID:** `STH_federation_flavour.146`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.146](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.146)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Transfer Starbase (text key `theFederation.1210.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Transferring our primary Starbase to the control of \[Root.GetName\] is a major step, we place the ability to defend \[selected_member_world.capital_scope.GetName\] into the direct responsibility of Starfleet, this is a huge risk for us, but we trust Starfleet, please ensure the safety of our citizens. We would also require compensation in order to build a new Shipyard to ensure that we can continue to construct ships.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"situation_federation_membership_starbase_agree_temp"* is set
  - Remember this as target *"selected_member_world"*

## Options (1)

1. Transfer Starbase to Starfleet.

## Option 1 of 1: Transfer Starbase to Starfleet.

Button text key: `theFederation.1210.a`

### Effects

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

## Flags set by this event

`ufp_member_world_shipyard`, `ufp_starfleet_run_starbase`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
