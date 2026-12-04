# Parameter Designation

- **Type:** Event
- **ID:** `STH_borg_operation.1005`
- **Listed in:** [Events > STH_borg_operation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1005](https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_operation` (faction: borg, category: misc, 13 events)
- **Title:** Parameter Designation (text key `STH_borg_operation.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:target_ship_system`
- **Picture:** `sth_GFX_evt_borgTNGEra` ([image](https://www.stnewhorizons.org/pictures/borgTNGEra.webp))
- **Source file:** `STH_borg_operation_events.txt`

## Description

Displaying available target types. Resource allocation sufficient for single target acquisition and assimilation. Designate priority objective configuration.

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
- **The source -> Target:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship class is **Science Ship**
    - Remember this as target *"target_science_ship"*
  - **Pick a random owned ship:**
    - **Where:**
      - Ship class is **Construction Ship**
    - Remember this as target *"target_construction_ship"*
  - **Pick a random owned ship:**
    - **Where:**
      - Ship class is **Military Ship**
    - Remember this as target *"target_military_ship"*

## Options (3)

1. Assimilate science vessel.
2. Assimilate construction vessel.
3. Assimilate military vessel.

## Option 1 of 3: Assimilate science vessel.

Button text key: `STH_borg_operation.1005.a`

### Shows if

The option is only shown if:

- Target "target science ship" exists

### Effects

- **Target "target science ship":**
  - Set ship flag *"targeted_by\_"*
  - *@root = true*
  - Set ship flag *"esp_target"*
- **The source:**
  - Set Espionage Operation Flag: Esp Assimilate Ship Science

### Flags set

`esp_target`, `targeted_by_`

## Option 2 of 3: Assimilate construction vessel.

Button text key: `STH_borg_operation.1005.b`

### Shows if

The option is only shown if:

- Target "target construction ship" exists

### Effects

- **Target "target construction ship":**
  - Set ship flag *"targeted_by\_"*
  - *@root = true*
  - Set ship flag *"esp_target"*
- **The source:**
  - Set Espionage Operation Flag: Esp Assimilate Ship Construction

### Flags set

`esp_target`, `targeted_by_`

## Option 3 of 3: Assimilate military vessel.

Button text key: `STH_borg_operation.1005.c`

### Shows if

The option is only shown if:

- Target "target military ship" exists

### Effects

- **Target "target military ship":**
  - Set ship flag *"targeted_by\_"*
  - *@root = true*
  - Set ship flag *"esp_target"*
- **The source:**
  - Set Espionage Operation Flag: Esp Assimilate Ship Military

### Flags set

`esp_target`, `targeted_by_`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The source:**
    - Set Espionage Operation Progress Locked: **no**

## Flags set by this event

`esp_target`, `targeted_by_`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
