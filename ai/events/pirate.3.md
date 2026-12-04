# pirate.3

- **Type:** Event
- **ID:** `pirate.3`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.3](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `pirate_events.txt`

## Trigger Conditions

The event can only fire if:

- The owner exists
- **The owner:**
  - Is a normal country
- **The source:**
  - **The star system:**
    - **None of the following:**
      - **Any System Planet:**
        - Is the homeworld
- **None of the following:**
  - **The owner:**
    - Country flag *"outer_system_mining_stations_constructed"* is set
    - Country flag *"birth_of_piracy"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - **None of the following:**
      - Set variable *"outer_system_mining_stations"* = \[object Object\]
  - **Then do:**
    - Set variable *"outer_system_mining_stations"* = 1
  - **Otherwise:**
    - Set variable *"outer_system_mining_stations"* = 1
  - **If the following is true:**
    - Set variable *"outer_system_mining_stations"* = \[object Object\]
  - **Then do:**
    - Set country flag *"outer_system_mining_stations_constructed"*

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
owner = {
    if = {
        limit = {
            NOT = {
                check_variable = {
                    which = outer_system_mining_stations
                    value > 0
                }
            }
        }
        set_variable = {
            which = outer_system_mining_stations
            value = 1
        }
    }
    else = {
        change_variable = {
            which = outer_system_mining_stations
            value = 1
        }
    }
    if = {
        limit = {
            check_variable = {
                which = outer_system_mining_stations
                value > 4
            }
        }
        set_country_flag = outer_system_mining_stations_constructed
    }
}
```

## Flags set by this event

`outer_system_mining_stations_constructed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
