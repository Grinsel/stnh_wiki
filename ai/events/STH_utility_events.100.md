# STH_utility_events.100

- **Type:** Event
- **ID:** `STH_utility_events.100`
- **Listed in:** [Events > STH_utility_events](https://www.stnewhorizons.org/ai/events/groups/sth-utility-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_utility_events&selectedEvent=STH_utility_events.100](https://www.stnewhorizons.org/events.html?namespace=STH_utility_events&selectedEvent=STH_utility_events.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_utility_events` (faction: generic, category: misc, 1 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_utility_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Grab Fleet Power To Variable 2: **yes**
- **If the following is true:**
  - Set variable *"tempFleetValue2"* = \[object Object\]
- **Then do:**
  - **If the following is true:**
    - Num Ships: at least 400
  - **Then do:**
    - **Repeat while:**
      - `count = 5`
      - **Pick a random owned ship:**
        - **Where:**
          - Ship class is **Military Ship**
        - Delete Ship: This
  - **Otherwise, if:**
    - Num Ships: at least 300
  - **Then do:**
    - **Repeat while:**
      - `count = 4`
      - **Pick a random owned ship:**
        - **Where:**
          - Ship class is **Military Ship**
        - Delete Ship: This
  - **Otherwise, if:**
    - Num Ships: at least 200
  - **Then do:**
    - **Repeat while:**
      - `count = 3`
      - **Pick a random owned ship:**
        - **Where:**
          - Ship class is **Military Ship**
        - Delete Ship: This
  - **Otherwise, if:**
    - Num Ships: at least 100
  - **Then do:**
    - **Repeat while:**
      - `count = 2`
      - **Pick a random owned ship:**
        - **Where:**
          - Ship class is **Military Ship**
        - Delete Ship: This
  - **Otherwise:**
    - **Pick a random owned ship:**
      - **Where:**
        - Ship class is **Military Ship**
      - Delete Ship: This

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
if = {
    limit = {
        check_variable = {
            which = tempFleetValue2
            value > tempFleetValue
        }
    }
    if = {
        limit = {
            num_ships >= 400
        }
        while = {
            count = 5
            random_owned_ship = {
                limit = {
                    is_ship_class = shipclass_military
                }
                delete_ship = this
            }
        }
    }
    else_if = {
        limit = {
            num_ships >= 300
        }
        while = {
            count = 4
            random_owned_ship = {
                limit = {
                    is_ship_class = shipclass_military
                }
                delete_ship = this
            }
        }
    }
    else_if = {
        limit = {
            num_ships >= 200
        }
        while = {
            count = 3
            random_owned_ship = {
                limit = {
                    is_ship_class = shipclass_military
                }
                delete_ship = this
            }
        }
    }
    else_if = {
        limit = {
            num_ships >= 100
        }
        while = {
            count = 2
            random_owned_ship = {
                limit = {
                    is_ship_class = shipclass_military
                }
                delete_ship = this
            }
        }
    }
    else = {
        random_owned_ship = {
            limit = {
                is_ship_class = shipclass_military
            }
            delete_ship = this
        }
    }
}
```

## Triggered By (5)

Events that fire this event:

- [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md) - via its own effects (not a specific option)
- [`STH_fix.173`](https://www.stnewhorizons.org/ai/events/STH_fix.173.md) - via its own effects (not a specific option)
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (`STH_mirror_invasion.1000`) - via option 1 "Understood."
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1001.md) (`STH_mirror_invasion.1001`) - via option 1 "Understood."
- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
