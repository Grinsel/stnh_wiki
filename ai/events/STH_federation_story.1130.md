# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1130`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1130](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1130)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad6` ([image](https://www.stnewhorizons.org/pictures/skorrJihad6.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The tower appears to contain a single entrance at its base and no windows. TChar leads the way inside, into the relative warmth of a chamber lit only by the reflections on the ice outside.

A single sealed door is found, with a control panel on the wall beside it.

The door will not open on its own.

## Options (3)

1. Use Sord's engineering expertise to open the door.
2. Use Em/3/Green's lockpicking expertise to open the door.
3. Use \[skorr_jihad_leader.GetName\] to open the door.

## Option 1 of 3: Use Sord's engineering expertise to open the door.

Button text key: `STH_federation_story.1130.a`

### Shows if

The option is only shown if:

- **Not:** Country flag *"skorr_jihad_companion_1_dead"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.1131](https://www.stnewhorizons.org/ai/events/STH_federation_story.1131.md)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1131.md) (`STH_federation_story.1131`)

## Option 2 of 3: Use Em/3/Green's lockpicking expertise to open the door.

Button text key: `STH_federation_story.1130.b`

### Shows if

The option is only shown if:

- **Not:** Country flag *"skorr_jihad_companion_4_dead"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.1132](https://www.stnewhorizons.org/ai/events/STH_federation_story.1132.md)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1132.md) (`STH_federation_story.1132`)

## Option 3 of 3: Use \[skorr_jihad_leader.GetName\] to open the door.

Button text key: `STH_federation_story.1130.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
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
      - Trigger event [STH_federation_story.1133](https://www.stnewhorizons.org/ai/events/STH_federation_story.1133.md)
    - **50:**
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
      - Trigger event [STH_federation_story.1134](https://www.stnewhorizons.org/ai/events/STH_federation_story.1134.md)

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
hidden_effect = {
    random_list = {
        50 = {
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
                id = STH_federation_story.1133
            }
        }
        50 = {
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
                id = STH_federation_story.1134
            }
        }
    }
}
```

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1133.md) (`STH_federation_story.1133`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1134.md) (`STH_federation_story.1134`)

## Triggered By (7)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1123.md) (`STH_federation_story.1123`) - via option 1 "The Soul must be inside."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1124.md) (`STH_federation_story.1124`) - via option 1 "The Soul must be inside."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1125.md) (`STH_federation_story.1125`) - via option 1 "The Soul must be inside."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1126.md) (`STH_federation_story.1126`) - via option 1 "The Soul must be inside."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1127.md) (`STH_federation_story.1127`) - via option 1 "The Soul must be inside."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1128.md) (`STH_federation_story.1128`) - via option 1 "The Soul must be inside."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1129.md) (`STH_federation_story.1129`) - via option 1 "The Soul must be inside."

## Triggers (4)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1131.md) (`STH_federation_story.1131`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1132.md) (`STH_federation_story.1132`) - from option 2
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1133.md) (`STH_federation_story.1133`) - from option 3
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1134.md) (`STH_federation_story.1134`) - from option 3

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1134.md) (`STH_federation_story.1134`)
- depth 4: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1130.md) (`STH_federation_story.1130`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
