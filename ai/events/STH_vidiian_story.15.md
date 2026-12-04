# STH_vidiian_story.15

- **Type:** Event
- **ID:** `STH_vidiian_story.15`
- **Listed in:** [Events > STH_vidiian_story](https://www.stnewhorizons.org/ai/events/groups/sth-vidiian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_story&selectedEvent=STH_vidiian_story.15](https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_story&selectedEvent=STH_vidiian_story.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vidiian_story` (faction: vidiian, category: story, 12 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_vidiian_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"phageCureResearchInProgress"*
- **If the following is true:**
  - **Not:** Target "phageCureScientist" exists
- **Then do:**
  - **Create a new leader:**
    - Name:
    - Class: Scientist
    - Species: Owner Species
    - Event Leader: **yes**
  - **The newly created leader:**
    - Remember this as target *"phageCureScientist"*
    - Set leader flag *"phageCureScientist"*
    - Recruitable: **no**
- **Randomly choose one of:**
  - **199:**
    - Trigger event [STH_vidiian_story.11](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.11.md)
  - **1:**
    - **Modifier:**
      - `factor = 2`
      - Set variable *"phageCureAttempts"* = \[object Object\]
    - **Modifier:**
      - `factor = 2`
      - Set variable *"phageCureAttempts"* = \[object Object\]
    - **Modifier:**
      - `factor = 2`
      - Set variable *"phageCureAttempts"* = \[object Object\]
    - **Modifier:**
      - `factor = 2`
      - Set variable *"phageCureAttempts"* = \[object Object\]
    - **Modifier:**
      - `factor = 2`
      - Set variable *"phageCureAttempts"* = \[object Object\]
    - **Modifier:**
      - `factor = 2`
      - Set variable *"phageCureAttempts"* = \[object Object\]
    - **Modifier:**
      - `factor = 2`
      - Set variable *"phageCureAttempts"* = \[object Object\]
    - **Modifier:**
      - `factor = 2`
      - Set variable *"phageCureAttempts"* = \[object Object\]
    - **Modifier:**
      - `factor = 2`
      - Years passed: more than 50
    - **Modifier:**
      - `factor = 2`
      - Years passed: more than 100
    - **Modifier:**
      - `factor = 2`
      - Years passed: more than 150
    - **Modifier:**
      - `factor = 2`
      - Years passed: more than 200
    - Trigger event [STH_vidiian_story.12](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.12.md)

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
random_list = {
    199 = {
        country_event = {
            id = STH_vidiian_story.11
            days = 0
            scopes = {
                from = event_target:phageCureScientist
            }
        }
    }
    1 = {
        modifier = {
            factor = 2
            check_variable = {
                which = phageCureAttempts
                value > 0
            }
        }
        modifier = {
            factor = 2
            check_variable = {
                which = phageCureAttempts
                value > 1
            }
        }
        modifier = {
            factor = 2
            check_variable = {
                which = phageCureAttempts
                value > 5
            }
        }
        modifier = {
            factor = 2
            check_variable = {
                which = phageCureAttempts
                value > 10
            }
        }
        modifier = {
            factor = 2
            check_variable = {
                which = phageCureAttempts
                value > 15
            }
        }
        modifier = {
            factor = 2
            check_variable = {
                which = phageCureAttempts
                value > 20
            }
        }
        modifier = {
            factor = 2
            check_variable = {
                which = phageCureAttempts
                value > 25
            }
        }
        modifier = {
            factor = 2
            check_variable = {
                which = phageCureAttempts
                value > 30
            }
        }
        modifier = {
            factor = 2
            years_passed > 50
        }
        modifier = {
            factor = 2
            years_passed > 100
        }
        modifier = {
            factor = 2
            years_passed > 150
        }
        modifier = {
            factor = 2
            years_passed > 200
        }
        country_event = {
            id = STH_vidiian_story.12
            days = 0
            scopes = {
                from = event_target:phageCureScientist
            }
        }
    }
}
```

## Triggers (2)

Events this event fires:

- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.11.md) (`STH_vidiian_story.11`) - from the event's own effects (not a specific option)
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.12.md) (`STH_vidiian_story.12`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 16.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) (`STH_caretaker.101`)
- depth 11: [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`)
- depth 12: [The Phage](https://www.stnewhorizons.org/ai/events/STH_caretaker.91.md) (`STH_caretaker.91`)
- depth 13: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.4.md) (`STH_vidiian_story.4`)
- depth 14: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.6.md) (`STH_vidiian_story.6`)
- depth 15: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.12.md) (`STH_vidiian_story.12`)
- depth 16: [`STH_vidiian_story.15`](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.15.md) <- **this event**

## Flags set by this event

`phageCureScientist`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
