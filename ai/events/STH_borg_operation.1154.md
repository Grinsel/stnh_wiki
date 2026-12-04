# Colony Rescue

- **Type:** Event
- **ID:** `STH_borg_operation.1154`
- **Listed in:** [Events > STH_borg_operation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1154](https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1154)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_operation` (faction: borg, category: misc, 13 events)
- **Title:** Colony Rescue (text key `STH_borg_operation.1154.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgBattle` ([image](https://www.stnewhorizons.org/pictures/borgBattle.webp))
- **Source file:** `STH_borg_operation_events.txt`

## Description

First responders have arrived at \[From.GetName\] in time to witness a \[FromFrom.GetSpecies\] vessel literally 'scooping' our settlement up with its tractor beams. Initial scans indicate that while much of the colony has been devastated by the attack, many of the structures and people remain. We cannot be certain if our forces will be enough to stop them, but we must try!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"discovered_borg_harvest_operation"*
- **The source:**
  - +50 Add Planet Devastation
- Set variable *"colony_harvest_level"* = trigger:fleet_power
- **Depending on:**
  - Trigger: Is Difficulty
  - **0:**
    - **Multiply Variable:**
      - Which: Colony Harvest Level
      - `value = 0.05`
  - **1:**
    - **Multiply Variable:**
      - Which: Colony Harvest Level
      - `value = 0.15`
  - **2:**
    - **Multiply Variable:**
      - Which: Colony Harvest Level
      - `value = 0.2`
  - **3:**
    - **Multiply Variable:**
      - Which: Colony Harvest Level
      - `value = 0.3`
  - **4:**
    - **Multiply Variable:**
      - Which: Colony Harvest Level
      - `value = 0.4`
  - **5:**
    - **Multiply Variable:**
      - Which: Colony Harvest Level
      - `value = 0.5`
  - **6:**
    - **Multiply Variable:**
      - Which: Colony Harvest Level
      - `value = 0.6`
- **The source's source:**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **yes**
      - Can Upgrade: **no**
      - Can Disband: **no**
      - Can Change Composition: **no**
      - Can Change Leader: **no**
      - Uses Naval Capacity: **no**
    - Name: Harvest Vessel
    - **Effect:**
      - **Create a new ship:**
        - Name: 047
        - Design: Borg Assimilation Cube
        - Graphical Culture: Borg 01
        - Upgradable: **no**
      - **The newly created ship:**
        - Apply modifier **"Assimilation Cube"**
        - Apply modifier **"Borg Assimilation Cube Size"** for mult: value:borg_harvest_cube_power_mult
      - **Set Location:**
        - **Target:** root.from
        - +10 Distance
        - +0 Angle
      - Set fleet flag *"borg_colony_harvest_fleet"*
      - *@root = true*
      - Transfer ownership to: Target "assimilation cube country"
  - **The newly created fleet:**
    - **Auto Move To Planet:**
      - **Target:** root.from
      - Clear Auto Move On Arrival: **no**
  - Clear Variable: Cube Name

## Options (1)

1. The line must be drawn here!

## Option 1 of 1: The line must be drawn here!

Button text key: `STH_borg_operation.1154.a`

## Triggered By (1)

Events that fire this event:

- [Silent Colony](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1151.md) (`STH_borg_operation.1151`) - via option 2 "\[FromFrom.GetSpeciesName\] aggression will not be tolerated!"

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Parameter Designation](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1101.md) (`STH_borg_operation.1101`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Parameter Designation](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1101.md) (`STH_borg_operation.1101`)
- depth 1: [Silent Colony](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1151.md) (`STH_borg_operation.1151`)
- depth 2: [Colony Rescue](https://www.stnewhorizons.org/ai/events/STH_borg_operation.1154.md) (`STH_borg_operation.1154`) <- **this event**

## Flags set by this event

`borg_colony_harvest_fleet`, `discovered_borg_harvest_operation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
