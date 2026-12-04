# Praetorian Naval Museum

- **Type:** Event
- **ID:** `STH_naval_museum.1201`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1201](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Praetorian Naval Museum (text key `STH_naval_museum.1201.name`)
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

## Options (12)

1. Recommission Rea-Class.
2. Retire Rea-Class.
3. Recommission S'Tanet-Class.
4. Retire S'Tanet-Class.
5. Recommission Jo'rek-Class.
6. Retire Jo'rek-Class.
7. Recommission Ar'hael-Class.
8. Retire Ar'hael-Class.
9. Recommission Decius-Class.
10. Retire Decius-Class.
11. Back.
12. Goodbye.

## Option 1 of 12: Recommission Rea-Class.

Button text key: `STH_naval_museum.1201.a`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_bop_rea"* is set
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
  - `y_rea_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_bop_rea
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
        y_rea_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Rea Class Bird-of-Prey**
- **Not:** Country flag *"temp_drydock_rom_bop_rea"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_bop_rea"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1201](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`)

## Option 2 of 12: Retire Rea-Class.

Button text key: `STH_naval_museum.1201.b`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_bop_rea"* is set

### Shows if

The option is only shown if:

- Has researched **Rea Class Bird-of-Prey**
- **Not:** Country flag *"temp_drydock_rom_bop_rea"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_bop_rea"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1201](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`)

### Flags set

`drydock_rom_bop_rea`

## Option 3 of 12: Recommission S'Tanet-Class.

Button text key: `STH_naval_museum.1201.c`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_bop_stanet"* is set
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
  - `y_stanet_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_bop_stanet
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
        y_stanet_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Advanced Starbird Prototype**
- **Not:** Country flag *"temp_drydock_rom_bop_stanet"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_bop_stanet"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1201](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`)

## Option 4 of 12: Retire S'Tanet-Class.

Button text key: `STH_naval_museum.1201.d`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_bop_stanet"* is set

### Shows if

The option is only shown if:

- Has researched **Advanced Starbird Prototype**
- **Not:** Country flag *"temp_drydock_rom_bop_stanet"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_bop_stanet"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1201](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`)

### Flags set

`drydock_rom_bop_stanet`

## Option 5 of 12: Recommission Jo'rek-Class.

Button text key: `STH_naval_museum.1201.e`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_bop_jorek"* is set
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
  - `y_jorek_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_bop_jorek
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
        y_jorek_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Heavy Bird-of-Prey Design**
- **Not:** Country flag *"temp_drydock_rom_bop_jorek"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_bop_jorek"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1201](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`)

## Option 6 of 12: Retire Jo'rek-Class.

Button text key: `STH_naval_museum.1201.f`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_bop_jorek"* is set

### Shows if

The option is only shown if:

- Has researched **Heavy Bird-of-Prey Design**
- **Not:** Country flag *"temp_drydock_rom_bop_jorek"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_bop_jorek"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1201](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`)

### Flags set

`drydock_rom_bop_jorek`

## Option 7 of 12: Recommission Ar'hael-Class.

Button text key: `STH_naval_museum.1201.g`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_bop_arhael"* is set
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
  - `y_arhael_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_bop_arhael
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
        y_arhael_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Reman Design Principles Incorporation**
- **Not:** Country flag *"temp_drydock_rom_bop_arhael"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_bop_arhael"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1201](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`)

## Option 8 of 12: Retire Ar'hael-Class.

Button text key: `STH_naval_museum.1201.h`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_bop_arhael"* is set

### Shows if

The option is only shown if:

- Has researched **Reman Design Principles Incorporation**
- **Not:** Country flag *"temp_drydock_rom_bop_arhael"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_bop_arhael"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1201](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`)

### Flags set

`drydock_rom_bop_arhael`

## Option 9 of 12: Recommission Decius-Class.

Button text key: `STH_naval_museum.1201.i`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_shrike_cruiser_decius"* is set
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
  - `y_decius_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_shrike_cruiser_decius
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
        y_decius_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Starbird Blueprints**
- **Not:** Country flag *"temp_drydock_rom_shrike_cruiser_decius"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_shrike_cruiser_decius"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1201](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`)

## Option 10 of 12: Retire Decius-Class.

Button text key: `STH_naval_museum.1201.j`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_shrike_cruiser_decius"* is set

### Shows if

The option is only shown if:

- Has researched **Starbird Blueprints**
- **Not:** Country flag *"temp_drydock_rom_shrike_cruiser_decius"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_shrike_cruiser_decius"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1201](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`)

### Flags set

`drydock_rom_shrike_cruiser_decius`

## Option 11 of 12: Back.

Button text key: `STH_naval_museum.1201.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1200](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`)

## Option 12 of 12: Goodbye.

Button text key: `STH_naval_museum.1201.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`) - via option 2 "Show Birds of Prey."
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`) - via option 1 "Recommission Rea-Class.", option 2 "Retire Rea-Class.", option 3 "Recommission S'Tanet-Class.", option 4 "Retire S'Tanet-Class.", option 5 "Recommission Jo'rek-Class.", option 6 "Retire Jo'rek-Class.", option 7 "Recommission Ar'hael-Class.", option 8 "Retire Ar'hael-Class.", option 9 "Recommission Decius-Class.", option 10 "Retire Decius-Class."

## Triggers (2)

Events this event fires:

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`) - from option 11
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10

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
- depth 10: [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`) <- **this event**

## Flags set by this event

`drydock_rom_bop_arhael`, `drydock_rom_bop_jorek`, `drydock_rom_bop_rea`, `drydock_rom_bop_stanet`, `drydock_rom_shrike_cruiser_decius`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
