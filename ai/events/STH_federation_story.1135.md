# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1135`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1135](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1135)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1135.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad7` ([image](https://www.stnewhorizons.org/pictures/skorrJihad7.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Entering the door the team come to a bridge covering a great chasm. The bridge is damaged, a hole in its centre proving a risky jump. TChar crosses to the other side on his wings, but the rest of the team must decide how to cross.

## Options (3)

1. Use Tzscci's great span cover the hole.
2. Use Lara's spear as a hand hold.
3. Risk jumping across.

## Option 1 of 3: Use Tzscci's great span cover the hole.

Button text key: `STH_federation_story.1135.a`

### Shows if

The option is only shown if:

- **Not:** Country flag *"skorr_jihad_companion_2_dead"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.1136](https://www.stnewhorizons.org/ai/events/STH_federation_story.1136.md)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1136.md) (`STH_federation_story.1136`)

## Option 2 of 3: Use Lara's spear as a hand hold.

Button text key: `STH_federation_story.1135.b`

### Shows if

The option is only shown if:

- **Not:** Country flag *"skorr_jihad_companion_3_dead"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.1137](https://www.stnewhorizons.org/ai/events/STH_federation_story.1137.md)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1137.md) (`STH_federation_story.1137`)

## Option 3 of 3: Risk jumping across.

Button text key: `STH_federation_story.1135.c`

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
        - `factor = 4`
        - Set variable *"skorr_jihad_leader_health"* = \[object Object\]
      - Trigger event [STH_federation_story.1138](https://www.stnewhorizons.org/ai/events/STH_federation_story.1138.md)
    - **50:**
      - **Modifier:**
        - `factor = 1.5`
        - Set variable *"skorr_jihad_leader_health"* = \[object Object\]
      - **Modifier:**
        - `factor = 2`
        - Set variable *"skorr_jihad_leader_health"* = \[object Object\]
      - Trigger event [STH_federation_story.1139](https://www.stnewhorizons.org/ai/events/STH_federation_story.1139.md)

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
                    value > 75
                }
            }
            modifier = {
                factor = 4
                check_variable = {
                    which = skorr_jihad_leader_health
                    value > 100
                }
            }
            country_event = {
                id = STH_federation_story.1138
            }
        }
        50 = {
            modifier = {
                factor = 1.5
                check_variable = {
                    which = skorr_jihad_leader_health
                    value < 50
                }
            }
            modifier = {
                factor = 2
                check_variable = {
                    which = skorr_jihad_leader_health
                    value < 25
                }
            }
            country_event = {
                id = STH_federation_story.1139
            }
        }
    }
}
```

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1138.md) (`STH_federation_story.1138`)
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1139.md) (`STH_federation_story.1139`)

## Triggered By (3)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1131.md) (`STH_federation_story.1131`) - via option 1 "Proceed."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1132.md) (`STH_federation_story.1132`) - via option 1 "Proceed."
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1133.md) (`STH_federation_story.1133`) - via option 1 "Proceed."

## Triggers (4)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1136.md) (`STH_federation_story.1136`) - from option 1
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1137.md) (`STH_federation_story.1137`) - from option 2
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1138.md) (`STH_federation_story.1138`) - from option 3
- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1139.md) (`STH_federation_story.1139`) - from option 3

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1139.md) (`STH_federation_story.1139`)
- depth 4: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1135.md) (`STH_federation_story.1135`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
