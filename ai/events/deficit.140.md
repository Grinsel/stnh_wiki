# Acute Food Shortages

- **Type:** Event
- **ID:** `deficit.140`
- **Listed in:** [Events > deficit](https://www.stnewhorizons.org/ai/events/groups/deficit.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.140](https://www.stnewhorizons.org/events.html?namespace=deficit&selectedEvent=deficit.140)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `deficit` (faction: generic, category: misc, 13 events)
- **Title:** Acute Food Shortages (text key `deficit.140.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_deficit` ([image](https://www.stnewhorizons.org/pictures/bankruptcy.webp))
- **Source file:** `situation_deficit_events.txt`

## Description

The food shortages befalling our empire are becoming increasingly problematic. It is clear that we will have to take decisive action, otherwise the shortages will become terminal within a matter of months.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Ordered Owned Planet:**
    - **Where:**
      - **Any one of:**
        - Districts: \[object Object\],\[object Object\]
        - Districts: \[object Object\],\[object Object\]
        - Districts: \[object Object\],\[object Object\]
    - +0 Position
    - Order By: Value:Farming Districts Value
    - Remember this as target *"looted_planet"*

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
owner = {
    ordered_owned_planet = {
        limit = {
            OR = {
                num_districts = {
                    type = district_farming
                    value >= 4
                }
                num_districts = {
                    type = district_farming_hunting
                    value >= 4
                }
                num_districts = {
                    type = district_farming_CPM
                    value >= 1
                }
            }
        }
        position = 0
        order_by = value:farming_districts_value
        save_event_target_as = looted_planet
    }
}
```

## Options (2)

1. Reallocate resources from \[looted_planet.GetName\].
2. Everything is going according to plan.

## Option 1 of 2: Reallocate resources from \[looted_planet.GetName\].

Button text key: `deficit.100.B`

### Shows if

The option is only shown if:

- Target "looted planet" exists

### Effects

- **The owner:**
  - Medium Fixed Food Reward: **yes**
- **Target "looted planet":**
  - +50 Add Planet Devastation

## Option 2 of 2: Everything is going according to plan.

Button text key: `deficit.100.C`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
