# STH_borg.6009

- **Type:** Event
- **ID:** `STH_borg.6009`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6009](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6009)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Is Variable Set: Borg Cube Assembly Progress
- **Then do:**
  - **If the following is true:**
    - Country flag *"borg_cube_assembly_3"* is set
  - **Then do:**
    - Set variable *"borg_cube_assembly_progress"* = 15
  - **Otherwise, if:**
    - Country flag *"borg_cube_assembly_2"* is set
  - **Then do:**
    - Set variable *"borg_cube_assembly_progress"* = 10
  - **Otherwise, if:**
    - Country flag *"borg_cube_assembly_1"* is set
  - **Then do:**
    - Set variable *"borg_cube_assembly_progress"* = 5
  - **Otherwise:**
    - Set variable *"borg_cube_assembly_progress"* = 0
- Remove country flag *"borg_ship_cube_started"*
- Remove country flag *"borg_cube_assembly_1"*
- Remove country flag *"borg_cube_assembly_2"*
- Remove country flag *"borg_cube_assembly_3"*
- **If the following is true:**
  - **The source:**
    - Is Large Ship Size: **yes**
- **Then do:**
  - Set variable *"borg_cube_assembly_progress"* = 4
- **Otherwise, if:**
  - **The source:**
    - Is Medium Ship Size: **yes**
- **Then do:**
  - Set variable *"borg_cube_assembly_progress"* = 2
- **Otherwise:**
  - Set variable *"borg_cube_assembly_progress"* = 1
- **The source:**
  - Destroy Ship: THIS
- **If the following is true:**
  - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
- **Then do:**
  - Set variable *"borg_cube_assembly_progress"* = 0
  - Set country flag *"borg_cube_assembly_4"* (360 days)
  - Trigger event [STH_borg.6004](https://www.stnewhorizons.org/ai/events/STH_borg.6004.md) after 30 days (random delay up to 10 days)
- **Otherwise:**
  - Set country flag *"borg_ship_cube_started"*
  - **If the following is true:**
    - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
  - **Then do:**
    - Set country flag *"borg_cube_assembly_3"*
  - **Otherwise, if:**
    - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
  - **Then do:**
    - Set country flag *"borg_cube_assembly_2"*
  - **Otherwise, if:**
    - Set variable *"borg_cube_assembly_progress"* = \[object Object\]
  - **Then do:**
    - Set country flag *"borg_cube_assembly_1"*

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
if = {
    limit = {
        check_variable = {
            which = borg_cube_assembly_progress
            value >= 20
        }
    }
    set_variable = {
        which = borg_cube_assembly_progress
        value = 0
    }
    set_timed_country_flag = {
        flag = borg_cube_assembly_4
        days = 360
    }
    country_event = {
        id = STH_borg.6004
        days = 30
        random = 10
    }
}
else = {
    set_country_flag = borg_ship_cube_started
    if = {
        limit = {
            check_variable = {
                which = borg_cube_assembly_progress
                value >= 15
            }
        }
        set_country_flag = borg_cube_assembly_3
    }
    else_if = {
        limit = {
            check_variable = {
                which = borg_cube_assembly_progress
                value >= 10
            }
        }
        set_country_flag = borg_cube_assembly_2
    }
    else_if = {
        limit = {
            check_variable = {
                which = borg_cube_assembly_progress
                value >= 5
            }
        }
        set_country_flag = borg_cube_assembly_1
    }
}
```

## Triggered By (1)

Events that fire this event:

- [Hostile vessel captured](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md) (`STH_borg.6001`) - via option 4 "Finish construction of new Cube.", option 5 "Continue construction of new Cube. Completion draws near.", option 6 "Continue construction of new Cube.", option 7 "Prepare for construction of a Cube.", option 8 "Prepare for construction of a Cube."

## Triggers (1)

Events this event fires:

- [Cube ready for deployment](https://www.stnewhorizons.org/ai/events/STH_borg.6004.md) (`STH_borg.6004`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md)
- depth 1: [Hostile vessel captured](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md) (`STH_borg.6001`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6002.md) (`STH_borg.6002`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60020.md) (`STH_borg.60020`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60021.md) (`STH_borg.60021`)
- depth 2: [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md) <- **this event**
- depth 3: [Cube ready for deployment](https://www.stnewhorizons.org/ai/events/STH_borg.6004.md) (`STH_borg.6004`)
- depth 2: [\[This.GetName\] Under Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.7051.md) (`STH_borg.7051`)
- depth 3: [`STH_borg.7050`](https://www.stnewhorizons.org/ai/events/STH_borg.7050.md)
- depth 3: [\[This.GetName\] Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7052.md) (`STH_borg.7052`)

## Flags set by this event

`borg_cube_assembly_1`, `borg_cube_assembly_2`, `borg_cube_assembly_3`, `borg_cube_assembly_4`, `borg_ship_cube_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
