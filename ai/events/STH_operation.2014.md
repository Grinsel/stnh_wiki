# \[fromfrom.GetName\] Starbase Cloak Detection Sabotaged

- **Type:** Event
- **ID:** `STH_operation.2014`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2014](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2014)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** \[fromfrom.GetName\] Starbase Cloak Detection Sabotaged (text key `STH_operation.2014.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:sabotaged_starbase_system`
- **Picture:** `sth_GFX_evt_base_destroyed` ([image](https://www.stnewhorizons.org/pictures/base_destroyed.webp))
- **Source file:** `STH_operation_events.txt`

## Description

Our operatives have successfully struck a blow against the ability of \[fromfrom.GetName\] to detect our cloak operations in \[target.solar_system.GetName\]. \[spynetwork.leader.GetName\]'s team has been successful and has done a significant service for our Empire.

## Trigger Conditions

The event can only fire if:

- The source exists
- Target "sabotaged starbase" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> Target:**
  - Espionage Sabotage Anti Cloak Starbase Module: **yes**

## Options (4)

1. Exfiltrate quietly.
2. Exfiltrate quietly.
3. Cause as much damage as possible.
4. Strike at the Light Defense Satellite as well.

## Option 1 of 4: Exfiltrate quietly.

Button text key: `STH_operation.2014.a`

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

## Option 2 of 4: Exfiltrate quietly.

Button text key: `STH_operation.2014.a`

### Shows if

The option is only shown if:

- **The source -> Target -> The owner:**
  - Has Hostile Espionage Operation Ethics: OR Has Closed Borders: Root OR Is at war with The root scope

### Effects

- **The source -> Spynetwork:**
  - -45 Add Spy Network Level

## Option 3 of 4: Cause as much damage as possible.

Button text key: `STH_operation.2014.b`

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

Button text key: `STH_operation.2014.c`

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
    - Trigger event [STH_operation.2016](https://www.stnewhorizons.org/ai/events/STH_operation.2016.md)
- Destroy Espionage Operation: From

## Triggers (1)

Events this event fires:

- [Anti-Cloak Equipment Sabotaged at \[target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_operation.2016.md) (`STH_operation.2016`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [Anti-Cloak Equipment Sabotaged at \[target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_operation.2016.md) (`STH_operation.2016`)
- depth 4: [\[fromfrom.GetName\] Starbase Cloak Detection Sabotaged](https://www.stnewhorizons.org/ai/events/STH_operation.2014.md) (`STH_operation.2014`) <- **this event**

## Flags set by this event

`sabotaged_starbase_alert`, `STH_operation_complete_sabotage_starbase`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
