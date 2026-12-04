# STH_borg_crisis.230

- **Type:** Event
- **ID:** `STH_borg_crisis.230`
- **Listed in:** [Events > STH_borg_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-borg-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.230](https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.230)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_borg_crisis` (faction: borg, category: crisis, 14 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_crisis.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country type is **Borg Event**
- **Not:** Is In Combat:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"borg_assimilation_cube"*
- **The orbited body:**
  - Set variable *"borg_consumption"* = 25
  - Remember this as target *"borgAssimilatingPlanet"*
- **If the following is true:**
  - **The orbited body:**
    - Set variable *"borg_consumption"* = \[object Object\]
    - Set variable *"borg_consumption"* = \[object Object\]
- **Then do:**
  - **The orbited body:**
    - Destroy Colony: **yes**
    - Change Pc: Class Z (Assimilated)
  - **For every country:**
    - **Where:**
      - **For any owned planet where:**
        - **Distance:**
          - Source: Event Target:Borg Assimilation Cube
          - Max Distance: at most 100
    - Trigger event [STH_borg_crisis.250](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.250.md)
- **Queue Actions:**
  - **Find Closest System:**
    - **Trigger:**
      - Id: STH Borg Crisis.230.Trigger.2
      - **Any System Planet:**
        - The owner exists
        - **The owner:**
          - Is Hostile: Root.Owner
      - **Distance:**
        - Source: FROMFROM
        - Max Distance: at most 200
        - Min Distance: at least 0
    - **Found System:**
      - Move To: THIS
  - **Find Closest Planet:**
    - **Trigger:**
      - Id: STH Borg Crisis.230.Trigger.1
      - Is a colony
    - **Found Planet:**
      - Orbit Planet: THIS

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
if = {
    limit = {
        orbit = {
            check_variable = {
                which = borg_consumption
                value > 26
            }
            check_variable = {
                which = borg_consumption
                value < 100
            }
        }
    }
    orbit = {
        destroy_colony = yes
        change_pc = pc_assimilated
    }
    every_country = {
        limit = {
            any_owned_planet = {
                distance = {
                    source = event_target:borg_assimilation_cube
                    max_distance <= 100
                }
            }
        }
        country_event = {
            id = STH_borg_crisis.250
        }
    }
}
```

## Triggered By (1)

Events that fire this event:

- [`STH_borg_crisis.229`](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.229.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Borg Cube](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.250.md) (`STH_borg_crisis.250`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_borg_crisis.229`](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.229.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg_crisis.229`](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.229.md)
- depth 1: [`STH_borg_crisis.230`](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.230.md) <- **this event**
- depth 2: [Borg Cube](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.250.md) (`STH_borg_crisis.250`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
