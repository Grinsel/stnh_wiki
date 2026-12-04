# Basics - conclusion

- **Type:** Event
- **ID:** `STH_caretaker.72`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.72](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.72)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Basics - conclusion (text key `STH_caretaker.72.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darkShipInterior` ([image](https://www.stnewhorizons.org/pictures/darkShipInterior.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

We have lost many fine officers today amd learned a great lesson about life so far from home, without the support of our fleets and soldiers. We must not forget the lives lost on the planet and retaking our ship. Yet there is hope and good people willing to help. The science officer and Mr Neelix both had much more to give before being cruelly cut down. But the mission remains and there is still a crew to return home.

## Description variant 2 of 3

We have lost many fine officers today amd learned a great lesson about life so far from home, without the support of our fleets and soldiers. We must not forget the lives lost on the planet and retaking our ship. Yet there is hope and good people willing to help The Captain takes a moment to reflect on the contributions of all the crew who did not make it, pausing to note the contributions of one man who represents everything that \[root.owner.GetSpeciesName\] represents, their knowledge at the science station will be a big loss and who knows how this will impact the journey home.

## Description variant 3 of 3

\[intrepidAdmiral.GetName\] turns to face the crew, proud at the work each of them put into the last few weeks, pleased to see so many of the crew alive, but knowing this will not be the last challenge they face together, reciting the core values of the \[root.owner.GetSpeciesName\]. New friends have been made today and we have demonstrated that we will defend ourselves. The Chief Engineer reports that the return home can begin shortly and damage to the ship is superficial. Relieved that the crew is still together, the Captain takes a moment to reflect on the adventure ahead.

## Options (1)

1. Repair the ship.

## Option 1 of 1: Repair the ship.

Button text key: `STH_caretaker.72.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 1.5`
        - Set variable *"voyaging_leader_health"* = \[object Object\]
      - **Modifier:**
        - `factor = 2`
        - Set variable *"voyaging_leader_health"* = \[object Object\]
      - **Modifier:**
        - `factor = 1.25`
        - **Target "voyaging ship leader":**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 1.5`
        - **Target "voyaging ship leader":**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **Target "voyaging ship leader":**
          - +5 Has Total Skill
      - Trigger event [STH_caretaker.73](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md)
    - **50:**
      - **Modifier:**
        - `factor = 1.5`
        - Set variable *"voyaging_leader_health"* = \[object Object\]
      - **Modifier:**
        - `factor = 2`
        - Set variable *"voyaging_leader_health"* = \[object Object\]
      - **Modifier:**
        - `factor = 1.25`
        - **Target "voyaging ship leader":**
          - +1 Has Total Skill
      - Trigger event [STH_caretaker.73](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md)

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
hidden_effect = {
    random_list = {
        50 = {
            modifier = {
                factor = 1.5
                check_variable = {
                    which = voyaging_leader_health
                    value > 50
                }
            }
            modifier = {
                factor = 2
                check_variable = {
                    which = voyaging_leader_health
                    value > 100
                }
            }
            modifier = {
                factor = 1.25
                event_target:voyaging_ship_leader = {
                    has_total_skill = 3
                }
            }
            modifier = {
                factor = 1.5
                event_target:voyaging_ship_leader = {
                    has_total_skill = 4
                }
            }
            modifier = {
                factor = 2
                event_target:voyaging_ship_leader = {
                    has_total_skill = 5
                }
            }
            country_event = {
                id = STH_caretaker.73
            }
        }
        50 = {
            modifier = {
                factor = 1.5
                check_variable = {
                    which = voyaging_leader_health
                    value < 75
                }
            }
            modifier = {
                factor = 2
                check_variable = {
                    which = voyaging_leader_health
                    value < 50
                }
            }
            modifier = {
                factor = 1.25
                event_target:voyaging_ship_leader = {
                    has_total_skill = 1
                }
            }
            country_event = {
                id = STH_caretaker.73
            }
        }
    }
}
```

### Triggers events

- [The next adventure awaits](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) (`STH_caretaker.73`)

## Triggered By (7)

Events that fire this event:

- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.65.md) (`STH_caretaker.65`) - via option 1 "Excellent."
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.66.md) (`STH_caretaker.66`) - via option 1 "OK."
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.67.md) (`STH_caretaker.67`) - via option 1 "This is sad news."
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.68.md) (`STH_caretaker.68`) - via option 1 "This is terrible."
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.69.md) (`STH_caretaker.69`) - via option 1 "Tragic news."
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.70.md) (`STH_caretaker.70`) - via option 1 "Well done."
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.71.md) (`STH_caretaker.71`) - via option 1 "OK."

## Triggers (1)

Events this event fires:

- [The next adventure awaits](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) (`STH_caretaker.73`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.17`](https://www.stnewhorizons.org/ai/events/STH_caretaker.17.md)
- depth 8: [The adventure continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.18.md) (`STH_caretaker.18`)
- depth 9: [Basics](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) (`STH_caretaker.40`)
- depth 10: [The next adventure awaits](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) (`STH_caretaker.73`)
- depth 11: [Basics - conclusion](https://www.stnewhorizons.org/ai/events/STH_caretaker.72.md) (`STH_caretaker.72`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
