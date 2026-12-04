# wo' noH 'angweD

- **Type:** Event
- **ID:** `STH_naval_museum.1102`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1102](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** wo' noH 'angweD (text key `STH_naval_museum.1102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_museum_room` ([image](https://www.stnewhorizons.org/pictures/klingon_museum_room.webp))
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

1. Recommission Somraw-Class.
2. Retire Somraw-Class.
3. Recommission D5-Type.
4. Retire D5-Type.
5. Recommission Jev-Class.
6. Retire Jev-Class.
7. Recommission Hegh-Class.
8. Retire Hegh-Class.
9. Recommission Me'had'raw-Class.
10. Retire Me'had'raw-Class.
11. Back.
12. Goodbye.

## Option 1 of 12: Recommission Somraw-Class.

Button text key: `STH_naval_museum.1102.a`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_kdf_raptor_somraw"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_somraw_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_kdf_raptor_somraw
    OR = {
        AND = {
            has_technology = tech_klingon_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_klingon_society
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
        y_somraw_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Raptor Blueprints**
- **Not:** Country flag *"temp_drydock_kdf_raptor_somraw"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_kdf_raptor_somraw"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1102](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`)

## Option 2 of 12: Retire Somraw-Class.

Button text key: `STH_naval_museum.1102.b`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_kdf_raptor_somraw"* is set

### Shows if

The option is only shown if:

- Has researched **Raptor Blueprints**
- **Not:** Country flag *"temp_drydock_kdf_raptor_somraw"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_kdf_raptor_somraw"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1102](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`)

### Flags set

`drydock_kdf_raptor_somraw`

## Option 3 of 12: Recommission D5-Type.

Button text key: `STH_naval_museum.1102.c`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_kdf_raptor_d5"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_d5_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_kdf_raptor_d5
    OR = {
        AND = {
            has_technology = tech_klingon_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_klingon_society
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
        y_d5_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **The D5 Project**
- **Not:** Country flag *"temp_drydock_kdf_raptor_d5"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_kdf_raptor_d5"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1102](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`)

## Option 4 of 12: Retire D5-Type.

Button text key: `STH_naval_museum.1102.d`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_kdf_raptor_d5"* is set

### Shows if

The option is only shown if:

- Has researched **The D5 Project**
- **Not:** Country flag *"temp_drydock_kdf_raptor_d5"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_kdf_raptor_d5"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1102](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`)

### Flags set

`drydock_kdf_raptor_d5`

## Option 5 of 12: Recommission Jev-Class.

Button text key: `STH_naval_museum.1102.e`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_kdf_raptor_jev"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_jev_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_kdf_raptor_jev
    OR = {
        AND = {
            has_technology = tech_klingon_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_klingon_society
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
        y_jev_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Battlecruiser Blueprints**
- **Not:** Country flag *"temp_drydock_kdf_raptor_jev"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_kdf_raptor_jev"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1102](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`)

## Option 6 of 12: Retire Jev-Class.

Button text key: `STH_naval_museum.1102.f`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_kdf_raptor_jev"* is set

### Shows if

The option is only shown if:

- Has researched **Battlecruiser Blueprints**
- **Not:** Country flag *"temp_drydock_kdf_raptor_jev"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_kdf_raptor_jev"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1102](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`)

### Flags set

`drydock_kdf_raptor_jev`

## Option 7 of 12: Recommission Hegh-Class.

Button text key: `STH_naval_museum.1102.g`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_kdf_raptor_hegh"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_hegh_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_kdf_raptor_hegh
    OR = {
        AND = {
            has_technology = tech_klingon_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_klingon_society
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
        y_hegh_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Warship Blueprints**
- **Not:** Country flag *"temp_drydock_kdf_raptor_hegh"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_kdf_raptor_hegh"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1102](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`)

## Option 8 of 12: Retire Hegh-Class.

Button text key: `STH_naval_museum.1102.h`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_kdf_raptor_hegh"* is set

### Shows if

The option is only shown if:

- Has researched **Warship Blueprints**
- **Not:** Country flag *"temp_drydock_kdf_raptor_hegh"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_kdf_raptor_hegh"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1102](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`)

### Flags set

`drydock_kdf_raptor_hegh`

## Option 9 of 12: Recommission Me'had'raw-Class.

Button text key: `STH_naval_museum.1102.i`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_kdf_raptor_mehadraw"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_mehadraw_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_kdf_raptor_mehadraw
    OR = {
        AND = {
            has_technology = tech_klingon_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_klingon_society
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
        y_mehadraw_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Ultimate Raptor Design**
- **Not:** Country flag *"temp_drydock_kdf_raptor_mehadraw"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_kdf_raptor_mehadraw"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1102](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`)

## Option 10 of 12: Retire Me'had'raw-Class.

Button text key: `STH_naval_museum.1102.j`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_kdf_raptor_mehadraw"* is set

### Shows if

The option is only shown if:

- Has researched **Ultimate Raptor Design**
- **Not:** Country flag *"temp_drydock_kdf_raptor_mehadraw"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_kdf_raptor_mehadraw"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1102](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`)

### Flags set

`drydock_kdf_raptor_mehadraw`

## Option 11 of 12: Back.

Button text key: `STH_naval_museum.1102.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1100](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`)

## Option 12 of 12: Goodbye.

Button text key: `STH_naval_museum.1102.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`) - via option 3 "Show Raptors."
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`) - via option 1 "Recommission Somraw-Class.", option 2 "Retire Somraw-Class.", option 3 "Recommission D5-Type.", option 4 "Retire D5-Type.", option 5 "Recommission Jev-Class.", option 6 "Retire Jev-Class.", option 7 "Recommission Hegh-Class.", option 8 "Retire Hegh-Class.", option 9 "Recommission Me'had'raw-Class.", option 10 "Retire Me'had'raw-Class."

## Triggers (2)

Events this event fires:

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`) - from option 11
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10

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
- depth 9: [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`)
- depth 10: [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`) <- **this event**

## Flags set by this event

`drydock_kdf_raptor_d5`, `drydock_kdf_raptor_hegh`, `drydock_kdf_raptor_jev`, `drydock_kdf_raptor_mehadraw`, `drydock_kdf_raptor_somraw`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
