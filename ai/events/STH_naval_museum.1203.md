# Praetorian Naval Museum

- **Type:** Event
- **ID:** `STH_naval_museum.1203`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1203](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1203)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Praetorian Naval Museum (text key `STH_naval_museum.1203.name`)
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

1. Recommission Tellus-Class
2. Retire Tellus-Class
3. Recommission S'tasek-Class
4. Retire S'tasek-Class
5. Recommission S'harien-Class
6. Retire S'harien-Class
7. Recommission Kanassarum-Class
8. Retire Kanassarum-Class
9. Recommission Valdore-Class
10. Retire Valdore-Class
11. Back.
12. Goodbye.

## Option 1 of 12: Recommission Tellus-Class

Button text key: `STH_naval_museum.1203.a`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_warbird_tellus"* is set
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
  - `y_tellus_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_warbird_tellus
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
        y_tellus_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Warbird Blueprints**
- **Not:** Country flag *"temp_drydock_rom_warbird_tellus"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_warbird_tellus"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1203](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`)

## Option 2 of 12: Retire Tellus-Class

Button text key: `STH_naval_museum.1203.b`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_warbird_tellus"* is set

### Shows if

The option is only shown if:

- Has researched **Warbird Blueprints**
- **Not:** Country flag *"temp_drydock_rom_warbird_tellus"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_warbird_tellus"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1203](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`)

### Flags set

`drydock_rom_warbird_tellus`

## Option 3 of 12: Recommission S'tasek-Class

Button text key: `STH_naval_museum.1203.c`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_warbird_stasek"* is set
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
  - `y_stasek_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_warbird_stasek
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
        y_stasek_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Advanced Warbird Prototype**
- **Not:** Country flag *"temp_drydock_rom_warbird_stasek"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_warbird_stasek"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1203](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`)

## Option 4 of 12: Retire S'tasek-Class

Button text key: `STH_naval_museum.1203.d`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_warbird_stasek"* is set

### Shows if

The option is only shown if:

- Has researched **Advanced Warbird Prototype**
- **Not:** Country flag *"temp_drydock_rom_warbird_stasek"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_warbird_stasek"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1203](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`)

### Flags set

`drydock_rom_warbird_stasek`

## Option 5 of 12: Recommission S'harien-Class

Button text key: `STH_naval_museum.1203.e`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_warbird_sharien"* is set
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
  - `y_sharien_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_warbird_sharien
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
        y_sharien_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Battleship Blueprints**
- **Not:** Country flag *"temp_drydock_rom_warbird_sharien"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_warbird_sharien"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1203](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`)

## Option 6 of 12: Retire S'harien-Class

Button text key: `STH_naval_museum.1203.f`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_warbird_sharien"* is set

### Shows if

The option is only shown if:

- Has researched **Battleship Blueprints**
- **Not:** Country flag *"temp_drydock_rom_warbird_sharien"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_warbird_sharien"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1203](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`)

### Flags set

`drydock_rom_warbird_sharien`

## Option 7 of 12: Recommission Kanassarum-Class

Button text key: `STH_naval_museum.1203.g`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_warbird_kanassarum"* is set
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
  - `y_kanassarum_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_warbird_kanassarum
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
        y_kanassarum_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Advanced Romulan Ship Design**
- **Not:** Country flag *"temp_drydock_rom_warbird_kanassarum"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_warbird_kanassarum"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1203](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`)

## Option 8 of 12: Retire Kanassarum-Class

Button text key: `STH_naval_museum.1203.h`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_warbird_kanassarum"* is set

### Shows if

The option is only shown if:

- Has researched **Advanced Romulan Ship Design**
- **Not:** Country flag *"temp_drydock_rom_warbird_kanassarum"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_warbird_kanassarum"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1203](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`)

### Flags set

`drydock_rom_warbird_kanassarum`

## Option 9 of 12: Recommission Valdore-Class

Button text key: `STH_naval_museum.1203.i`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_rom_warbird_valdore"* is set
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
  - `y_valdore_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_rom_warbird_valdore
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
        y_valdore_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Reman Design Principles Incorporation**
- **Not:** Country flag *"temp_drydock_rom_warbird_valdore"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_rom_warbird_valdore"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1203](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`)

## Option 10 of 12: Retire Valdore-Class

Button text key: `STH_naval_museum.1203.j`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_rom_warbird_valdore"* is set

### Shows if

The option is only shown if:

- Has researched **Reman Design Principles Incorporation**
- **Not:** Country flag *"temp_drydock_rom_warbird_valdore"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_rom_warbird_valdore"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1203](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`)

### Flags set

`drydock_rom_warbird_valdore`

## Option 11 of 12: Back.

Button text key: `STH_naval_museum.1203.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1200](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`)

## Option 12 of 12: Goodbye.

Button text key: `STH_naval_museum.1203.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`) - via option 4 "Show Warbirds."
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`) - via option 1 "Recommission Tellus-Class", option 2 "Retire Tellus-Class", option 3 "Recommission S'tasek-Class", option 4 "Retire S'tasek-Class", option 5 "Recommission S'harien-Class", option 6 "Retire S'harien-Class", option 7 "Recommission Kanassarum-Class", option 8 "Retire Kanassarum-Class", option 9 "Recommission Valdore-Class", option 10 "Retire Valdore-Class"

## Triggers (2)

Events this event fires:

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`) - from option 11
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10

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
- depth 10: [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`) <- **this event**

## Flags set by this event

`drydock_rom_warbird_kanassarum`, `drydock_rom_warbird_sharien`, `drydock_rom_warbird_stasek`, `drydock_rom_warbird_tellus`, `drydock_rom_warbird_valdore`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
