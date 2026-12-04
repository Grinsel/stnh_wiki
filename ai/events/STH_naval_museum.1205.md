# Praetorian Naval Museum

- **Type:** Event
- **ID:** `STH_naval_museum.1205`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1205](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Praetorian Naval Museum (text key `STH_naval_museum.1205.name`)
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

1. Recommission Gallant-Class.
2. Retire Gallant-Class.
3. Recommission Praetor-Class.
4. Retire Praetor-Class.
5. Recommission Pontilus-Class.
6. Retire Pontilus-Class.
7. Recommission D'deridex-Class.
8. Retire D'deridex-Class.
9. Back.
10. Goodbye.

## Option 1 of 10: Recommission Gallant-Class.

Button text key: `STH_naval_museum.1205.g`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_battleship_gallant"* is set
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
  - `y_gallant_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_battleship_gallant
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
        y_gallant_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Advanced Starbird Prototype**
- **Not:** Country flag *"temp_drydock_rom_battleship_gallant"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_battleship_gallant"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1205](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`)

## Option 2 of 10: Retire Gallant-Class.

Button text key: `STH_naval_museum.1205.h`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_battleship_gallant"* is set

### Shows if

The option is only shown if:

- Has researched **Advanced Starbird Prototype**
- **Not:** Country flag *"temp_drydock_rom_battleship_gallant"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_battleship_gallant"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1205](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`)

### Flags set

`drydock_rom_battleship_gallant`

## Option 3 of 10: Recommission Praetor-Class.

Button text key: `STH_naval_museum.1205.e`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_battleship_praetor"* is set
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
  - `y_praetor_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_battleship_praetor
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
        y_praetor_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Praetor Class Battleship**
- **Not:** Country flag *"temp_drydock_rom_battleship_praetor"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_battleship_praetor"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1205](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`)

## Option 4 of 10: Retire Praetor-Class.

Button text key: `STH_naval_museum.1205.f`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_battleship_praetor"* is set

### Shows if

The option is only shown if:

- Has researched **Praetor Class Battleship**
- **Not:** Country flag *"temp_drydock_rom_battleship_praetor"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_battleship_praetor"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1205](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`)

### Flags set

`drydock_rom_battleship_praetor`

## Option 5 of 10: Recommission Pontilus-Class.

Button text key: `STH_naval_museum.1205.a`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_battleship_pontilus"* is set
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
  - `y_pontilus_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_battleship_pontilus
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
        y_pontilus_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Battleship Blueprints**
- **Not:** Country flag *"temp_drydock_rom_battleship_pontilus"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_battleship_pontilus"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1205](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`)

## Option 6 of 10: Retire Pontilus-Class.

Button text key: `STH_naval_museum.1205.b`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_battleship_pontilus"* is set

### Shows if

The option is only shown if:

- Has researched **Starbird Blueprints**
- **Not:** Country flag *"temp_drydock_rom_battleship_pontilus"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_battleship_pontilus"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1205](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`)

### Flags set

`drydock_rom_battleship_pontilus`

## Option 7 of 10: Recommission D'deridex-Class.

Button text key: `STH_naval_museum.1205.c`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_battleship_dderidex"* is set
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
  - `y_dderidex_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_battleship_dderidex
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
        y_dderidex_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **The D'Deridex Project**
- **Not:** Country flag *"temp_drydock_rom_battleship_dderidex"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_battleship_dderidex"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1205](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`)

## Option 8 of 10: Retire D'deridex-Class.

Button text key: `STH_naval_museum.1205.d`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_battleship_dderidex"* is set

### Shows if

The option is only shown if:

- Has researched **The D'Deridex Project**
- **Not:** Country flag *"temp_drydock_rom_battleship_dderidex"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_battleship_dderidex"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1205](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`)

### Flags set

`drydock_rom_battleship_dderidex`

## Option 9 of 10: Back.

Button text key: `STH_naval_museum.1205.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1200](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`)

## Option 10 of 10: Goodbye.

Button text key: `STH_naval_museum.1205.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`) - via option 9 "Show Battleships."
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`) - via option 1 "Recommission Gallant-Class.", option 2 "Retire Gallant-Class.", option 3 "Recommission Praetor-Class.", option 4 "Retire Praetor-Class.", option 5 "Recommission Pontilus-Class.", option 6 "Retire Pontilus-Class.", option 7 "Recommission D'deridex-Class.", option 8 "Retire D'deridex-Class."

## Triggers (2)

Events this event fires:

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`) - from option 9
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8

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
- depth 10: [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`) <- **this event**

## Flags set by this event

`drydock_rom_battleship_dderidex`, `drydock_rom_battleship_gallant`, `drydock_rom_battleship_pontilus`, `drydock_rom_battleship_praetor`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
