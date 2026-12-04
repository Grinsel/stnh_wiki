# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1140`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1140](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1140)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1140.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad8` ([image](https://www.stnewhorizons.org/pictures/skorrJihad8.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

TChar steps through the green door of the exit, his eyes narrow and cold.

'Cannot even die right!' he shouts.

Chasing the Skorr prince into the chamber beyond, the door slams behind \[skorr_jihad_leader.GetName\]. TChar is airborne, and circles a platform in the middle of the giant sphere of the chamber.

'What are you doing?' \[skorr_jihad_leader.GetName\] demands.

'Stopping you from returning the Soul! My people have become weak, and only the theft of the Soul can rouse us from our millennia long slumber!.'

He smiles a little before shouting, 'But you have earned yourself a decent death, I suppose. Come. Fight me! I'll even turn the gravity off for you.'

## Options (1)

1. Fight TChar.

## Option 1 of 1: Fight TChar.

Button text key: `STH_federation_story.1140.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - **Modifier:**
        - `factor = 1.5`
        - Set variable *"skorr_jihad_leader_health"* = \[object Object\]
      - **Modifier:**
        - `factor = 2`
        - Set variable *"skorr_jihad_leader_health"* = \[object Object\]
      - **Modifier:**
        - `factor = 1.25`
        - **Target "skorr jihad leader":**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 1.5`
        - **Target "skorr jihad leader":**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **Target "skorr jihad leader":**
          - +5 Has Total Skill
      - Trigger event [STH_federation_story.1141](https://www.stnewhorizons.org/ai/events/STH_federation_story.1141.md)
    - **40:**
      - **Modifier:**
        - `factor = 1.5`
        - Set variable *"skorr_jihad_leader_health"* = \[object Object\]
      - **Modifier:**
        - `factor = 2`
        - Set variable *"skorr_jihad_leader_health"* = \[object Object\]
      - **Modifier:**
        - `factor = 1.25`
        - **Target "skorr jihad leader":**
          - +1 Has Total Skill
      - Trigger event [STH_federation_story.1142](https://www.stnewhorizons.org/ai/events/STH_federation_story.1142.md)

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
hidden_effect = {
    random_list = {
        60 = {
            modifier = {
                factor = 1.5
                check_variable = {
                    which = skorr_jihad_leader_health
                    value > 50
                }
            }
            modifier = {
                factor = 2
                check_variable = {
                    which = skorr_jihad_leader_health
                    value > 100
                }
            }
            modifier = {
                factor = 1.25
                event_target:skorr_jihad_leader = {
                    has_total_skill = 3
                }
            }
            modifier = {
                factor = 1.5
                event_target:skorr_jihad_leader = {
                    has_total_skill = 4
                }
            }
            modifier = {
                factor = 2
                event_target:skorr_jihad_leader = {
                    has_total_skill = 5
                }
            }
            country_event = {
                id = STH_federation_story.1141
            }
        }
        40 = {
            modifier = {
                factor = 1.5
                check_variable = {
                    which = skorr_jihad_leader_health
                    value < 75
                }
            }
            modifier = {
                factor = 2
                check_variable = {
                    which = skorr_jihad_leader_health
                    value < 50
                }
            }
            modifier = {
                factor = 1.25
                event_target:skorr_jihad_leader = {
                    has_total_skill = 1
                }
            }
            country_event = {
                id = STH_federation_story.1142
            }
        }
    }
}
```

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1141.md) (`STH_federation_story.1141`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1142.md) (`STH_federation_story.1142`)

## Triggered By (3)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1136.md) (`STH_federation_story.1136`) - via option 1 "Proceed."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1137.md) (`STH_federation_story.1137`) - via option 1 "Proceed."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1138.md) (`STH_federation_story.1138`) - via option 1 "Proceed."

## Triggers (2)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1141.md) (`STH_federation_story.1141`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1142.md) (`STH_federation_story.1142`) - from option 1

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1142.md) (`STH_federation_story.1142`)
- depth 4: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1140.md) (`STH_federation_story.1140`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
