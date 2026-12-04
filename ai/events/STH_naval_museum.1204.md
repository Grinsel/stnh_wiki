# Praetorian Naval Museum

- **Type:** Event
- **ID:** `STH_naval_museum.1204`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1204](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1204)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Praetorian Naval Museum (text key `STH_naval_museum.1204.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_museum_room` ([image](https://www.stnewhorizons.org/pictures/romulan_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

...

Slots: \[root.GetMuseumNumber\]/\[root.GetMuseumMax\]

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"naval_museum_country"*
  - **The leader:**
    - Remember this as target *"naval_museum_administrator"*

## Options (10)

1. Recommission T'shen-Class
2. Retire T'shen-Class
3. Recommission Debrune-Class.
4. Retire Debrune-Class.
5. Recommission Valkis-Class.
6. Retire Valkis-Class.
7. Recommission Kaskara-Class.
8. Retire Kaskara-Class.
9. Back.
10. Goodbye.

## Option 1 of 10: Recommission T'shen-Class

Button text key: `STH_naval_museum.1204.a`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_starbird_tshen"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Romulus Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Romulus Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_tshen_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_starbird_tshen
    OR = {
        AND = {
            has_technology = tech_romulan_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_romulan_society
            }
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 4
                }
            }
        }
    }
    NOT = {
        has_country_flag = 5
        y_tshen_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Starbird Blueprints**
- **Not:** Country flag *"temp_drydock_rom_starbird_tshen"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_starbird_tshen"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1204](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`)

## Option 2 of 10: Retire T'shen-Class

Button text key: `STH_naval_museum.1204.b`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_starbird_tshen"* is set

### Shows if

The option is only shown if:

- Has researched **Starbird Blueprints**
- **Not:** Country flag *"temp_drydock_rom_starbird_tshen"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_starbird_tshen"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1204](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`)

### Flags set

`drydock_rom_starbird_tshen`

## Option 3 of 10: Recommission Debrune-Class.

Button text key: `STH_naval_museum.1204.c`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_starbird_debrune"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Romulus Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Romulus Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_debrune_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_starbird_debrune
    OR = {
        AND = {
            has_technology = tech_romulan_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_romulan_society
            }
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 4
                }
            }
        }
    }
    NOT = {
        has_country_flag = 5
        y_debrune_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Advanced Starbird Prototype**
- **Not:** Country flag *"temp_drydock_rom_starbird_debrune"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_starbird_debrune"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1204](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`)

## Option 4 of 10: Retire Debrune-Class.

Button text key: `STH_naval_museum.1204.d`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_starbird_debrune"* is set

### Shows if

The option is only shown if:

- Has researched **Advanced Starbird Prototype**
- **Not:** Country flag *"temp_drydock_rom_starbird_debrune"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_starbird_debrune"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1204](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`)

### Flags set

`drydock_rom_starbird_debrune`

## Option 5 of 10: Recommission Valkis-Class.

Button text key: `STH_naval_museum.1204.e`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_starbird_valkis"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Romulus Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Romulus Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_valkis_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_starbird_valkis
    OR = {
        AND = {
            has_technology = tech_romulan_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_romulan_society
            }
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 4
                }
            }
        }
    }
    NOT = {
        has_country_flag = 5
        y_valkis_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Advanced Romulan Ship Design**
- **Not:** Country flag *"temp_drydock_rom_starbird_valkis"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_starbird_valkis"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1204](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`)

## Option 6 of 10: Retire Valkis-Class.

Button text key: `STH_naval_museum.1204.f`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_starbird_valkis"* is set

### Shows if

The option is only shown if:

- Has researched **Advanced Romulan Ship Design**
- **Not:** Country flag *"temp_drydock_rom_starbird_valkis"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_starbird_valkis"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1204](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`)

### Flags set

`drydock_rom_starbird_valkis`

## Option 7 of 10: Recommission Kaskara-Class.

Button text key: `STH_naval_museum.1204.g`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_starbird_kaskara"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Romulus Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Romulus Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_kaskara_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_starbird_kaskara
    OR = {
        AND = {
            has_technology = tech_romulan_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_romulan_society
            }
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 4
                }
            }
        }
    }
    NOT = {
        has_country_flag = 5
        y_kaskara_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Reman Design Principles Incorporation**
- **Not:** Country flag *"temp_drydock_rom_starbird_kaskara"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_starbird_kaskara"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1204](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`)

## Option 8 of 10: Retire Kaskara-Class.

Button text key: `STH_naval_museum.1204.h`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_starbird_kaskara"* is set

### Shows if

The option is only shown if:

- Has researched **Reman Design Principles Incorporation**
- **Not:** Country flag *"temp_drydock_rom_starbird_kaskara"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_starbird_kaskara"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1204](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`)

### Flags set

`drydock_rom_starbird_kaskara`

## Option 9 of 10: Back.

Button text key: `STH_naval_museum.1204.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1200](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`)

## Option 10 of 10: Goodbye.

Button text key: `STH_naval_museum.1204.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`) - via option 5 "Show Starbirds."
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`) - via option 1 "Recommission T'shen-Class", option 2 "Retire T'shen-Class", option 3 "Recommission Debrune-Class.", option 4 "Retire Debrune-Class.", option 5 "Recommission Valkis-Class.", option 6 "Retire Valkis-Class.", option 7 "Recommission Kaskara-Class.", option 8 "Retire Kaskara-Class."

## Triggers (2)

Events this event fires:

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`) - from option 9
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`)
- depth 10: [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`) <- **this event**

## Flags set by this event

`drydock_rom_starbird_debrune`, `drydock_rom_starbird_kaskara`, `drydock_rom_starbird_tshen`, `drydock_rom_starbird_valkis`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
