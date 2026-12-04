# wo' noH 'angweD

- **Type:** Event
- **ID:** `STH_naval_museum.1101`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1101](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** wo' noH 'angweD (text key `STH_naval_museum.1101.name`)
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

1. Recommission Borghel-Class.
2. Retire Borghel-Class.
3. Recommission Blas Rika Class
4. Retire Blas Rika-Class.
5. Recommission Hom cha'par-Class.
6. Retire Hom cha'par-Class.
7. Recommission B'rel-Class.
8. Retire B'rel-Class.
9. Recommission Pagh-Class.
10. Retire Pagh-Class.
11. Back.
12. Goodbye.

## Option 1 of 12: Recommission Borghel-Class.

Button text key: `STH_naval_museum.1101.a`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_kdf_bop_borghel"* is set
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
  - `y_borghel_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_kdf_bop_borghel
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
        y_borghel_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Borghel-Class Bird-of-Prey**
- **Not:** Country flag *"temp_drydock_kdf_bop_borghel"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_kdf_bop_borghel"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1101](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`)

## Option 2 of 12: Retire Borghel-Class.

Button text key: `STH_naval_museum.1101.b`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_kdf_bop_borghel"* is set

### Shows if

The option is only shown if:

- Has researched **Borghel-Class Bird-of-Prey**
- **Not:** Country flag *"temp_drydock_kdf_bop_borghel"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_kdf_bop_borghel"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1101](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`)

### Flags set

`drydock_kdf_bop_borghel`

## Option 3 of 12: Recommission Blas Rika Class

Button text key: `STH_naval_museum.1101.c`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_kdf_bop_blasrika"* is set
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
  - `y_blasrika_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_kdf_bop_blasrika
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
        y_blasrika_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Advanced B-Series Bird-of-Prey**
- **Not:** Country flag *"temp_drydock_kdf_bop_blasrika"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_kdf_bop_blasrika"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1101](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`)

## Option 4 of 12: Retire Blas Rika-Class.

Button text key: `STH_naval_museum.1101.d`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_kdf_bop_blasrika"* is set

### Shows if

The option is only shown if:

- Has researched **Advanced B-Series Bird-of-Prey**
- **Not:** Country flag *"temp_drydock_kdf_bop_blasrika"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_kdf_bop_blasrika"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1101](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`)

### Flags set

`drydock_kdf_bop_blasrika`

## Option 5 of 12: Recommission Hom cha'par-Class.

Button text key: `STH_naval_museum.1101.e`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_kdf_bop_homcha"* is set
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
  - `y_homcha_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_kdf_bop_homcha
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
        y_homcha_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Battlecruiser Blueprints**
- **Not:** Country flag *"temp_drydock_kdf_bop_homcha"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_kdf_bop_homcha"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1101](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`)

## Option 6 of 12: Retire Hom cha'par-Class.

Button text key: `STH_naval_museum.1101.f`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_kdf_bop_homcha"* is set

### Shows if

The option is only shown if:

- Has researched **Battlecruiser Blueprints**
- **Not:** Country flag *"temp_drydock_kdf_bop_homcha"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_kdf_bop_homcha"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1101](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`)

### Flags set

`drydock_kdf_bop_homcha`

## Option 7 of 12: Recommission B'rel-Class.

Button text key: `STH_naval_museum.1101.g`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_kdf_bop_brel"* is set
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
  - `y_brel_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_kdf_bop_brel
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
        y_brel_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Next Generation Rapid Deployment Gunboat**
- **Not:** Country flag *"temp_drydock_kdf_bop_brel"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_kdf_bop_brel"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1101](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`)

## Option 8 of 12: Retire B'rel-Class.

Button text key: `STH_naval_museum.1101.h`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_kdf_bop_brel"* is set

### Shows if

The option is only shown if:

- Has researched **Next Generation Rapid Deployment Gunboat**
- **Not:** Country flag *"temp_drydock_kdf_bop_brel"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_kdf_bop_brel"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1101](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`)

### Flags set

`drydock_kdf_bop_brel`

## Option 9 of 12: Recommission Pagh-Class.

Button text key: `STH_naval_museum.1101.i`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_kdf_bop_pagh"* is set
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
  - `y_pagh_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_kdf_bop_pagh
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
        y_pagh_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **The Negh'Var Project**
- **Not:** Country flag *"temp_drydock_kdf_bop_pagh"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_kdf_bop_pagh"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1101](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`)

## Option 10 of 12: Retire Pagh-Class.

Button text key: `STH_naval_museum.1101.j`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_kdf_bop_pagh"* is set

### Shows if

The option is only shown if:

- Has researched **The Negh'Var Project**
- **Not:** Country flag *"temp_drydock_kdf_bop_pagh"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_kdf_bop_pagh"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1101](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`)

### Flags set

`drydock_kdf_bop_pagh`

## Option 11 of 12: Back.

Button text key: `STH_naval_museum.1101.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1100](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`)

## Option 12 of 12: Goodbye.

Button text key: `STH_naval_museum.1101.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`) - via option 2 "Show Birds of Prey."
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`) - via option 1 "Recommission Borghel-Class.", option 2 "Retire Borghel-Class.", option 3 "Recommission Blas Rika Class", option 4 "Retire Blas Rika-Class.", option 5 "Recommission Hom cha'par-Class.", option 6 "Retire Hom cha'par-Class.", option 7 "Recommission B'rel-Class.", option 8 "Retire B'rel-Class.", option 9 "Recommission Pagh-Class.", option 10 "Retire Pagh-Class."

## Triggers (2)

Events this event fires:

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`) - from option 11
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10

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
- depth 10: [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`) <- **this event**

## Flags set by this event

`drydock_kdf_bop_blasrika`, `drydock_kdf_bop_borghel`, `drydock_kdf_bop_brel`, `drydock_kdf_bop_homcha`, `drydock_kdf_bop_pagh`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
