# STH_federation_story.801

- **Type:** Event
- **ID:** `STH_federation_story.801`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.801](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.801)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Ship flag *"USS_discovery"* is set OR Ship flag *"USS_glenn"* is set OR Ship flag *"USS_crossfield"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set variable *"spore_jumps"* = 1
- Apply modifier **"Shields Disabled"** for 30 days
- **If the following is true:**
  - Has Hp Percentage: more than 0.16
  - **None of these:**
    - Has active modifier **Spore Drive Navigator**
    - Has active modifier **Spore Drive Navigator**
  - **None of these:**
    - Ship flag *"sh_spore_drive_navigator"* is set
    - Ship flag *"sh_spore_drive_navigator_tested"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **10:**
    - **10:**
      - +5 Reduce Hp Percent
    - **10:**
      - +10 Reduce Hp Percent
    - **10:**
      - +15 Reduce Hp Percent
- **If the following is true:**
  - **The fleet:**
    - Set variable *"spore_jumps"* = \[object Object\]
  - Has active modifier **Spore Drive Navigator**
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
      - *Log: "STH_federation_story.801 - safe jump"*
    - **50:**
      - Repair Ship: **yes**
      - +80 Reduce Hp Percent
      - Set Disabled: **yes**
      - **The fleet:**
        - Set Event Locked: **yes**
      - Trigger event [STH_federation_story.802](https://www.stnewhorizons.org/ai/events/STH_federation_story.802.md)

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
if = {
    limit = {
        fleet = {
            check_variable = {
                which = spore_jumps
                value >= 3
            }
        }
        has_modifier = sh_spore_drive_navigator
    }
    random_list = {
        50 = {
            log = "STH_federation_story.801 - safe jump"
        }
        50 = {
            repair_ship = yes
            reduce_hp_percent = 80
            set_disabled = yes
            fleet = {
                set_event_locked = yes
            }
            ship_event = {
                id = STH_federation_story.802
            }
        }
    }
}
```

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_jump_drive`

## Triggers (1)

Events this event fires:

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.802.md) (`STH_federation_story.802`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_story.801`](https://www.stnewhorizons.org/ai/events/STH_federation_story.801.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.801`](https://www.stnewhorizons.org/ai/events/STH_federation_story.801.md) <- **this event**
- depth 1: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.802.md) (`STH_federation_story.802`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
