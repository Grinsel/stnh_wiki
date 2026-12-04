# \[root.GetSabotagedStarbaseTitle\]

- **Type:** Event
- **ID:** `STH_operation.2005`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2005](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** \[root.GetSabotagedStarbaseTitle\] (text key `operation.2005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:sabotaged_starbase_system`
- **Picture:** `sth_GFX_evt_base_destroyed` ([image](https://www.stnewhorizons.org/pictures/base_destroyed.webp))
- **Source file:** `STH_operation_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

We have successfully sabotaged a military support structure aboard the \[sabotaged_starbase.GetName\] facility. Our operatives report minor casualties amongst those working nearby at the time their device activated.

This blow we've dealt to combat logistics within the \[sabotaged_starbase_owner.GetName\] will not go unnoticed by them.

We must now consider the deniability of our own actions. Any future operations in \[sabotaged_starbase_owner.GetAdj\] space will require us to maintain as much cover as we can - that is, assuming we wish to prioritize such discretion...

**Condition** (this text is used if):

- **The source -> Target -> The owner:**
  - **Any one of:**
    - Country flag *"anchorage_sabotaged"* is set
    - Country flag *"gun_battery_sabotaged"* is set
    - Country flag *"hangar_bay_sabotaged"* is set
    - Country flag *"missile_battery_sabotaged"* is set
    - Country flag *"deep_space_black_site_sabotaged"* is set
    - Country flag *"disruption_field_sabotaged"* is set
    - Country flag *"fleet_academy_sabotaged"* is set
    - Country flag *"naval_logistics_office_sabotaged"* is set
    - Country flag *"listening_post_sabotaged"* is set

## Description variant 2 of 3

We have struck a blow to commercial interests in and around the \[sabotaged_starbase_system.GetName\] system. Trading vessels are already clogging up the shipping lanes as local space traffic controllers scramble to draw up new holding patterns.

We must now consider the deniability of our own actions. Any future operations in \[sabotaged_starbase_owner.GetAdj\] space will require us to maintain as much cover as we can - that is, assuming we wish to prioritize such discretion...

**Condition** (this text is used if):

- **The source -> Target -> The owner:**
  - Country flag *"trading_hub_sabotaged"* is set OR Country flag *"offworld_trading_company_sabotaged"* is set OR Country flag *"resource_silo_sabotaged"* is set OR Country flag *"trader_proxy_office_sabotaged"* is set

## Description variant 3 of 3

We have struck a a successful blow to civic infrastructure in the \[sabotaged_starbase_system.GetName\] system. The ensuing chaos should serve our goals well.

We must now consider the deniability of our own actions. Any future operations in \[sabotaged_starbase_owner.GetAdj\] space will require us to maintain as much cover as we can - that is, assuming we wish to prioritize such discretion...

**Condition** (this text is used if):

- **The source -> Target -> The owner:**
  - **Any one of:**
    - Country flag *"art_college_sabotaged"* is set
    - Country flag *"black_hole_observatory_sabotaged"* is set
    - Country flag *"hydroponics_bay_sabotaged"* is set
    - Country flag *"missile_battery_sabotaged"* is set
    - Country flag *"crew_quarters_sabotaged"* is set
    - Country flag *"nebula_refinery_sabotaged"* is set
    - Country flag *"solar_panel_network_sabotaged"* is set

## Trigger Conditions

The event can only fire if:

- The source exists
- Target "sabotaged starbase" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> Target:**
  - **If the following is true:**
    - **Count Starbase Modules:**
      - Type: Shipyard
      - Count: at least 1
  - **Then do:**
    - Espionage Sabotage Starbase Module: **yes**
  - **Otherwise, if:**
    - Has Nonshipyard Starbase Buildings: **yes**
  - **Then do:**
    - Espionage Sabotage Starbase Building: **yes**
- **If the following is true:**
  - **The source:**
    - Has Espionage Asset Sabotage: **yes**
- **Then do:**
  - **Randomly choose one of:**
    - **1:**
      - **Modifier:**
        - `factor = 5`
        - **The source:**
          - Has Espionage Asset Technology: **yes**
      - **Modifier:**
        - `factor = 0`
        - **The source -> Target:**
          - **Count Starbase Modules:**
            - Type: Shipyard
            - Count: fewer than 2
      - Set country flag *"sabotage_starbase_collateral"*
      - *@from = true*
      - `target.owner = true`
    - **1:**
      - **Modifier:**
        - `factor = 5`
        - **The source:**
          - Has Espionage Asset Military: **yes**
      - Set country flag *"sabotage_starbase_defence"*
      - *@from = true*
      - `target.owner = true`
    - **4:**
      - **Modifier:**
        - `factor = 3`
        - **The root scope:**
          - **Relative Encryption Decryption:**
            - **Target:** from.target.owner
            - Value: fewer than 0.6

## Options (4)

1. Disband as cleanly as possible.
2. Disband as cleanly as possible.
3. Discretion is for the meek. Wreck this starbase.
4. Strike at the Light Defense Satellite as well.

## Option 1 of 4: Disband as cleanly as possible.

Button text key: `operation.2005.a`

### Shows if

The option is only shown if:

- **The source -> Target -> The owner:**
  - **None of these:**
    - Has Hostile Espionage Operation Ethics: **yes**
    - Has Closed Borders: Root
    - Is at war with The root scope

### Effects

- **The source -> Spynetwork:**
  - -30 Add Spy Network Level

## Option 2 of 4: Disband as cleanly as possible.

Button text key: `operation.2005.a`

### Shows if

The option is only shown if:

- **The source -> Target -> The owner:**
  - Has Hostile Espionage Operation Ethics: OR Has Closed Borders: Root OR Is at war with The root scope

### Effects

- **The source -> Spynetwork:**
  - -45 Add Spy Network Level

## Option 3 of 4: Discretion is for the meek. Wreck this starbase.

Button text key: `operation.2005.b`

### Shows if

The option is only shown if:

- Country flag *"sabotage_starbase_collateral"* is set
- *@from = true*
- `target.owner = true`

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- ***Behind the scenes:***
  - Remove country flag *"sabotage_starbase_collateral"*
  - *@from = true*
  - `target.owner = true`
- **The source:**
  - Destroy Espionage Asset Technology: **yes**
  - **Target:**
    - **Remove Random Starbase Module:**
      - Type: Shipyard
      - `count = 1`
  - **Spynetwork:**
    - -45 Add Spy Network Level

## Option 4 of 4: Strike at the Light Defense Satellite as well.

Button text key: `operation.2005.c`

### Requires

The option can only be picked if:

- **The source -> Target:**
  - **The fleet:**
    - **Count Controlled Ship:**
      - Count: more than 0
      - **Where:**
        - The owner exists
        - Ship size is **Light Defense Satellite**
- **Resource Stockpile Compare:**
  - Resource: Kemocite
  - Value: at least 2

### Shows if

The option is only shown if:

- Country flag *"sabotage_starbase_defence"* is set
- *@from = true*
- `target.owner = true`

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- ***Behind the scenes:***
  - **The source -> Target:**
    - **The fleet:**
      - **Pick a random owned ship:**
        - **Where:**
          - Ship size is **Light Defense Satellite**
        - Destroy Ship: This
- **The root scope:**
  - Gain Kemocite -2
- **The source:**
  - Destroy Espionage Asset Military: **yes**
  - **Spynetwork:**
    - -45 Add Spy Network Level

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **If the following is true:**
    - **The owner:**
      - **Not:** Country flag *"STH_operation_complete_sabotage_starbase"* is set
  - **Then do:**
    - **The owner:**
      - Set variable *"tinker_tailor_soldier_blorg_achievement_count"* = 1
      - Set country flag *"STH_operation_complete_sabotage_starbase"*
  - **The source -> Target -> The owner:**
    - Set country flag *"sabotaged_starbase_alert"* (1440 days)
    - Trigger event [STH_operation.2010](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md)
- Destroy Espionage Operation: From

## Triggers (1)

Events this event fires:

- [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`) <- **this event**
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [Anti-Cloak Equipment Sabotaged at \[target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_operation.2016.md) (`STH_operation.2016`)
- depth 3: [\[target_country.GetAdj\] Operations Disrupted](https://www.stnewhorizons.org/ai/events/STH_operation.2575.md) (`STH_operation.2575`)
- depth 3: [Branch Office Removed!](https://www.stnewhorizons.org/ai/events/STH_operation.3024.md) (`STH_operation.3024`)
- depth 3: [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md)
- depth 3: [Contact Lost](https://www.stnewhorizons.org/ai/events/operation.5000.md) (`operation.5000`)
- depth 3: [Multi-Phasic Force Fields](https://www.stnewhorizons.org/ai/events/operation.5016.md) (`operation.5016`)
- depth 4: [\[fromfrom.GetName\] Starbase Cloak Detection Sabotaged](https://www.stnewhorizons.org/ai/events/STH_operation.2014.md) (`STH_operation.2014`)
- depth 4: [`STH_operation.2574`](https://www.stnewhorizons.org/ai/events/STH_operation.2574.md)
- depth 4: [Operations Disrupted](https://www.stnewhorizons.org/ai/events/STH_operation.2576.md) (`STH_operation.2576`)
- depth 4: [Remove Criminal Organsation](https://www.stnewhorizons.org/ai/events/STH_operation.3023.md) (`STH_operation.3023`)
- depth 4: [`espionage.1000`](https://www.stnewhorizons.org/ai/events/espionage.1000.md)
- depth 4: [Hiding in Vivid Sight](https://www.stnewhorizons.org/ai/events/espionage.1030.md) (`espionage.1030`)
- depth 4: [Finders Keepers](https://www.stnewhorizons.org/ai/events/espionage.1050.md) (`espionage.1050`)
- depth 4: [Stray Communiqué](https://www.stnewhorizons.org/ai/events/espionage.1060.md) (`espionage.1060`)
- depth 4: [Contact Re-Established](https://www.stnewhorizons.org/ai/events/operation.5001.md) (`operation.5001`)
- depth 4: [Contact Confirmed Lost](https://www.stnewhorizons.org/ai/events/operation.5002.md) (`operation.5002`)
- depth 4: [Multi-Phasic Force Fields](https://www.stnewhorizons.org/ai/events/operation.5015.md) (`operation.5015`)
- depth 5: [`STH_operation.3022`](https://www.stnewhorizons.org/ai/events/STH_operation.3022.md)
- depth 5: [An Operative Resurfaces](https://www.stnewhorizons.org/ai/events/espionage.1001.md) (`espionage.1001`)
- depth 6: [Operation Canceled](https://www.stnewhorizons.org/ai/events/STH_operation.3025.md) (`STH_operation.3025`)
- depth 6: [An Insistent Former Operative](https://www.stnewhorizons.org/ai/events/espionage.1005.md) (`espionage.1005`)
- depth 6: [`espionage.1020`](https://www.stnewhorizons.org/ai/events/espionage.1020.md)
- depth 6: [`espionage.1025`](https://www.stnewhorizons.org/ai/events/espionage.1025.md)
- depth 7: [`espionage.1010`](https://www.stnewhorizons.org/ai/events/espionage.1010.md)
- depth 7: [`espionage.1015`](https://www.stnewhorizons.org/ai/events/espionage.1015.md)
- depth 7: [The Phantom Operative](https://www.stnewhorizons.org/ai/events/espionage.1017.md) (`espionage.1017`)
- depth 7: [Disavowed Operative Returned](https://www.stnewhorizons.org/ai/events/espionage.1021.md) (`espionage.1021`)
- depth 7: [It's a Ploy!](https://www.stnewhorizons.org/ai/events/espionage.1022.md) (`espionage.1022`)
- depth 8: [Disavowal Holds](https://www.stnewhorizons.org/ai/events/espionage.1011.md) (`espionage.1011`)
- depth 8: [Burned Bridges](https://www.stnewhorizons.org/ai/events/espionage.1012.md) (`espionage.1012`)
- depth 8: [Burned Bridges](https://www.stnewhorizons.org/ai/events/espionage.1013.md) (`espionage.1013`)
- depth 8: [Final Disavowal](https://www.stnewhorizons.org/ai/events/espionage.1016.md) (`espionage.1016`)

## Flags set by this event

`sabotage_starbase_collateral`, `sabotage_starbase_defence`, `sabotaged_starbase_alert`, `STH_operation_complete_sabotage_starbase`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
