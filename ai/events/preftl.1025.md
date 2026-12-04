# preftl.1025

- **Type:** Event
- **ID:** `preftl.1025`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1025](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1025)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a primitive civilization
- **The source:**
  - Country flag *"pre_ftl_robot_uprising"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Species Graphical Culture: **yes**
- **The source:**
  - **Every Owned Army:**
    - Remove Army: **yes**
- **Create a new species:**
  - Name:
  - Class: Machine
  - Portrait:
  - **Traits:**
    - Trait: Machine
    - Trait: Random Traits
  - Immortal: **yes**
- **Randomly choose one of:**
  - **1:**
    - Create Terminator Country: **yes**
  - **30:**
    - Create Assimilator Country: **yes**
  - **100:**
    - Create Machine Country: **yes**
- **Target "current uprising":**
  - Set Graphical Culture: Root
  - ***Behind the scenes:***
    - Establish Communications No Message: Root
- **The source's source:**
  - Remember this as target *"pre_ftl_planet"*
  - **The star system:**
    - **If the following is true:**
      - space_owner exists
      - **Space Owner:**
        - Country type is **Fail text**
    - **Then do:**
      - **Space Owner:**
        - Establish Communications No Message: Event Target:Current Uprising
        - Remember this as target *"system_owner"*
  - **If the following is true:**
    - observation_outpost_owner exists
    - **Observation Outpost Owner:**
      - Is the same as Target "system owner"
  - **Then do:**
    - **Target "system owner":**
      - ***Behind the scenes:***
        - **The previous scope:**
          - **Observation Outpost:**
            - Dismantle: **yes**
        - Gain 60 intel on Target "current uprising"
        - Trigger event [preftl.1110](https://www.stnewhorizons.org/ai/events/preftl.1110.md)
        - Trigger event [preftl.1115](https://www.stnewhorizons.org/ai/events/preftl.1115.md) after 5 days
  - **Otherwise:**
    - **Target "system owner":**
      - **Create Message:**
        - Type: A pre-FTL civilization in the $SYSTEM|Y$ system has achieved spaceflight and now claim the system as their own.
        - Localization: A pre-FTL civilization in the $SYSTEM|Y$ system has achieved spaceflight and now claim the system as their own.
        - `days = 30`
        - **Target:** fromfrom.solar_system
        - **Variable:**
          - Type: Name
          - Localization: System
          - Scope: Fromfrom.Solar System
  - **If the following is true:**
    - Planet class is **Class M-H (Torrid)**
  - **Then do:**
    - Set Carrier Flag: Tasty Desert
  - Transfer ownership to: Target "current uprising"
  - Set Capital: **yes**
  - **Repeat while:**
    - `count = 18`
    - **Create Pop Group:**
      - Species: Last Created Species
  - Remove All Districts: **yes**
  - Remove All Buildings: **yes**
  - Generate Start Buildings And Districts: **yes**
  - Apply modifier **"Stellar Culture Shock"** for 10 years
  - **Repeat while:**
    - **Where:**
      - **Count Owned Pop Amount:**
        - **Where:**
          - **Not:** Is the same species as The owner
        - Count: more than 10
    - **Random Owned Pop Group:**
      - **Where:**
        - **Not:** Is the same species as The owner
      - Kill Single Pop: **yes**
  - **The owner:**
    - **Random Controlled Ship:**
      - **Where:**
        - Ship size is **Primitive Space Station**
      - **The fleet:**
        - Destroy Fleet: THIS
    - Epic Fixed Unity Reward: **yes**
    - **If the following is true:**
      - **None of the following:**
        - **The owner:**
          - Has valid civic: **Determined Exterminator**
    - **Then do:**
      - **If the following is true:**
        - **Any Owned Pop Group:**
          - **The species:**
            - Is Archetype: Biological
      - **Then do:**
        - Small Fixed Food Reward: **yes**
        - **The previous scope:**
          - **Add District And Planet Size If Needed Effect:**
            - District: Agricultural District
      - **Otherwise, if:**
        - **Any Owned Pop Group:**
          - **The species:**
            - Is Archetype: LITHOID
      - **Then do:**
        - Small Fixed Minerals Reward: **yes**
        - **The previous scope:**
          - **Add District And Planet Size If Needed Effect:**
            - District: Industrial District
  - **The star system:**
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "current uprising"
        - **If the following is true:**
          - Has Starbase Size: Outpost
        - **Then do:**
          - Set starbase size: **Starbase (Level I)**
          - **Set starbase module:**
            - +1 Slot
            - Module: Shipyard
          - **Set starbase module:**
            - +2 Slot
            - Module: Shipyard
        - **Otherwise, if:**
          - **Not:** Has Starbase Module: Shipyard
        - **Then do:**
          - **Set starbase module:**
            - +1 Slot
            - Module: Shipyard
          - **Set starbase module:**
            - +2 Slot
            - Module: Shipyard
    - **Otherwise:**
      - **Create Starbase:**
        - Size: Starbase (Level I)
        - Module: Shipyard
        - Module: Shipyard
        - Owner: Event Target:Current Uprising
    - **Every Fleet In System:**
      - **Where:**
        - **The owner:**
          - **Not:** Is the same as Target "current uprising"
        - Is Mobile: **yes**
      - Set Mia: Mia Return Home
    - **Add Claims:**
      - Who: Event Target:System Owner
      - +1 Num Of Claims
      - Show Notification: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_defenders_lose`

## Triggers (2)

Events this event fires:

- [Successful Robotic Uprising](https://www.stnewhorizons.org/ai/events/preftl.1110.md) (`preftl.1110`) - from the event's own effects (not a specific option)
- [\[event_target:current_uprising.GetName\]](https://www.stnewhorizons.org/ai/events/preftl.1115.md) (`preftl.1115`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`preftl.1025`](https://www.stnewhorizons.org/ai/events/preftl.1025.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.1025`](https://www.stnewhorizons.org/ai/events/preftl.1025.md) <- **this event**
- depth 1: [Successful Robotic Uprising](https://www.stnewhorizons.org/ai/events/preftl.1110.md) (`preftl.1110`)
- depth 1: [\[event_target:current_uprising.GetName\]](https://www.stnewhorizons.org/ai/events/preftl.1115.md) (`preftl.1115`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
