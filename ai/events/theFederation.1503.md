# theFederation.1503

- **Type:** Event
- **ID:** `theFederation.1503`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1503](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1503)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **For any owned fleet where:**
  - Ship size is **Federation Member World Shipyard**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Subject:**
  - **Where:**
    - Country type is **Ufp Member World**
    - The capital planet exists
  - Remember this as target *"current_member_world"*
  - **The capital planet:**
    - **The star system:**
      - **Every Fleet In System:**
        - **Where:**
          - Ship size is **Federation Member World Shipyard**
          - **The owner:**
            - Is the same as The root scope
        - **If the following is true:**
          - **Target "current member world":**
            - **For any owned fleet where:**
              - Fleet flag *"ufp_member_world_shipyard"* is set
        - **Then do:**
          - Delete Fleet: This
        - **Otherwise:**
          - Transfer ownership to: Target "current member world"
          - Set fleet flag *"ufp_member_world_shipyard"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`ufp_member_world_shipyard`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
