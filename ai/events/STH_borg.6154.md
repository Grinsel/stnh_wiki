# STH_borg.6154

- **Type:** Event
- **ID:** `STH_borg.6154`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6154](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6154)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any Controlled Ship:**
  - **Any one of:**
    - Set variable *"borg_collective_remodulate_difficulty"* = \[object Object\]
    - Set variable *"borg_cooperative_remodulate_difficulty"* = \[object Object\]
    - Set variable *"unimatrix_zero_remodulate_difficulty"* = \[object Object\]
  - Is In Combat: **no**

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
any_controlled_ship = {
    OR = {
        check_variable = {
            which = borg_collective_remodulate_difficulty
            value > 0
        }
        check_variable = {
            which = borg_cooperative_remodulate_difficulty
            value > 0
        }
        check_variable = {
            which = unimatrix_zero_remodulate_difficulty
            value > 0
        }
    }
    is_in_combat = no
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Controlled Ship:**
  - **Where:**
    - Set variable *"borg_collective_remodulate_difficulty"* = \[object Object\]
    - Is In Combat: **no**
  - Set variable *"borg_collective_remodulate_difficulty"* = value:remodulation_difficulty_decay
- **Every Controlled Ship:**
  - **Where:**
    - Set variable *"borg_cooperative_remodulate_difficulty"* = \[object Object\]
    - Is In Combat: **no**
  - Set variable *"borg_cooperative_remodulate_difficulty"* = value:remodulation_difficulty_decay
- **Every Controlled Ship:**
  - **Where:**
    - Set variable *"unimatrix_zero_remodulate_difficulty"* = \[object Object\]
    - Is In Combat: **no**
  - Set variable *"unimatrix_zero_remodulate_difficulty"* = value:remodulation_difficulty_decay

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
every_controlled_ship = {
    limit = {
        check_variable = {
            which = borg_collective_remodulate_difficulty
            value > 0
        }
        is_in_combat = no
    }
    set_variable = {
        which = borg_collective_remodulate_difficulty
        value = value:remodulation_difficulty_decay
        EMPIRE = true
        borg_collective = true
    }
}
every_controlled_ship = {
    limit = {
        check_variable = {
            which = borg_cooperative_remodulate_difficulty
            value > 0
        }
        is_in_combat = no
    }
    set_variable = {
        which = borg_cooperative_remodulate_difficulty
        value = value:remodulation_difficulty_decay
        EMPIRE = true
        borg_cooperative = true
    }
}
every_controlled_ship = {
    limit = {
        check_variable = {
            which = unimatrix_zero_remodulate_difficulty
            value > 0
        }
        is_in_combat = no
    }
    set_variable = {
        which = unimatrix_zero_remodulate_difficulty
        value = value:remodulation_difficulty_decay
        EMPIRE = true
        unimatrix_zero = true
    }
}
```

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
