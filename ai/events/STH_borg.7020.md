# Assimilation Protocols Complete

- **Type:** Event
- **ID:** `STH_borg.7020`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7020](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Assimilation Protocols Complete (text key `STH_borg.7020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_assimilationShip1` ([image](https://www.stnewhorizons.org/pictures/assimilation1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Assimilation Protocols Completed. Drones aboard asset designated \[borg_ship_convert.GetName\] have completed the assimilation of the vessel and are ready to return the unit to \[Root.Capital_scope.GetName\] to complete its full integration into the collective.

Secondary protocols now engaged...

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- Is an Assimilator empire
- **For any owned ship where:**
  - Ship class is **Military Ship**
  - Is Borg Ship Size: **no**
  - Ship flag *"marked_for_assimilation"* is set
  - **Not:** Ship flag *"marked_assimilation_delay"* is set
  - **The fleet:**
    - Is Fleet Idle: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Military Ship**
    - Is Borg Ship Size: **no**
    - Ship flag *"marked_for_assimilation"* is set
    - **Not:** Ship flag *"marked_assimilation_delay"* is set
    - **The fleet:**
      - Is Fleet Idle: **yes**
  - Remember this as target *"borg_ship_convert"*
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Unassign leader
  - **If the following is true:**
    - Is Small Ship Size: **yes**
  - **Then do:**
    - **The owner:**
      - Set country flag *"small_ship_convert"* (3 days)
  - **If the following is true:**
    - Is Medium Ship Size: **yes**
  - **Then do:**
    - **The owner:**
      - Set country flag *"medium_ship_convert"* (3 days)
  - **If the following is true:**
    - Is Large Ship Size: **yes**
  - **Then do:**
    - **The owner:**
      - Set country flag *"large_ship_convert"* (3 days)

## Options (1)

1. Understood. We are the Borg.

## Option 1 of 1: Understood. We are the Borg.

Button text key: `STH_borg.7020.a`

### Effects

- **Target "borg ship convert":**
  - Delete Ship: This
- Gain Physics Research +50, Society Research +50, Engineering Research +50
- **If the following is true:**
  - Country flag *"small_ship_convert"* is set
- **Then do:**
  - **If the following is true:**
    - Has researched **The Agility of the Cone**
  - **Then do:**
    - **Randomly choose one of:**
      - **50:**
        - Spawn Borg Single Probe: **yes**
      - **50:**
        - Spawn Borg Single Scout: **yes**
- **If the following is true:**
  - Country flag *"medium_ship_convert"* is set
- **Then do:**
  - **If the following is true:**
    - Has researched **The Geometry of the Pyramid**
    - Has researched **The Perfection of the Sphere**
    - Has researched **The Intricacy of the Diamond**
  - **Then do:**
    - **Randomly choose one of:**
      - **33:**
        - Spawn Borg Single Pyramid: **yes**
      - **33:**
        - Spawn Borg Single Sphere: **yes**
      - **33:**
        - Spawn Borg Single Diamond: **yes**
  - **If the following is true:**
    - Has researched **The Geometry of the Pyramid**
    - Has researched **The Perfection of the Sphere**
    - **Not:** Has researched **The Intricacy of the Diamond**
  - **Then do:**
    - **Randomly choose one of:**
      - **50:**
        - Spawn Borg Single Pyramid: **yes**
      - **50:**
        - Spawn Borg Single Sphere: **yes**
  - **If the following is true:**
    - Has researched **The Geometry of the Pyramid**
    - **None of these:**
      - Has researched **The Perfection of the Sphere**
      - Has researched **The Intricacy of the Diamond**
  - **Then do:**
    - Spawn Borg Single Pyramid: **yes**
- **If the following is true:**
  - Country flag *"large_ship_convert"* is set
- **Then do:**
  - **If the following is true:**
    - Has researched **The Solidity of the Cube**
    - Has researched **A Resilient Cube**
    - Has researched **Unity of the Hive**
  - **Then do:**
    - **Randomly choose one of:**
      - **33:**
        - Spawn Borg Single Cube: **yes**
      - **33:**
        - Spawn Borg Single Tactical: **yes**
      - **33:**
        - Spawn Borg Single Super: **yes**
  - **If the following is true:**
    - Has researched **The Solidity of the Cube**
    - Has researched **A Resilient Cube**
    - **Not:** Has researched **Unity of the Hive**
  - **Then do:**
    - **Randomly choose one of:**
      - **50:**
        - Spawn Borg Single Cube: **yes**
      - **50:**
        - Spawn Borg Single Tactical: **yes**
  - **If the following is true:**
    - Has researched **The Solidity of the Cube**
    - **None of these:**
      - Has researched **A Resilient Cube**
      - Has researched **Unity of the Hive**
  - **Then do:**
    - Spawn Borg Single Cube: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`large_ship_convert`, `medium_ship_convert`, `small_ship_convert`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
