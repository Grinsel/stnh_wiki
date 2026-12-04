# Starfleet Historical Society

- **Type:** Event
- **ID:** `STH_naval_museum.1003`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1003](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Starfleet Historical Society (text key `STH_naval_museum.1003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

In starship classification, an explorer ship is a type of spacecraft designed for exploring unknown regions of space. The 21st century NASA ship Charybdis was classified as an 'explorer ship'. Please select the Explorer class you wish to Recommission.

Obsolete ship classes will automatically be retired into the museum, they will still be designable for 5 years after being retired. Once they have been fully retired, we can recommission old ship classes again, consuming one slot of the Recommissioned Ship Classes Roster. Recommissioning old ship classes requires a huge amount of personnel to maintain production, resulting in a 5 year cooldown period before we are able to retire this class again.

Slots: \[root.GetMuseumNumber\]/\[root.GetMuseumMax\]

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*

## Options (18)

1. Recommission NX-Type.
2. Retire NX-Type.
3. Recommission Hoover-Class.
4. Retire Hoover-Class.
5. Recommission Cardenas-Class.
6. Retire Cardenas-Class.
7. Recommission Miranda-Class.
8. Retire Miranda-Class.
9. Recommission New Orleans-Class.
10. Retire New Orleans-Class.
11. Recommission Cheyenne-Class.
12. Retire Cheyenne-Class.
13. Recommission Intrepid-Class.
14. Retire Intrepid-Class.
15. Recommission Lamarr-Class.
16. Retire Lamarr-Class.
17. Back.
18. Goodbye.

## Option 1 of 18: Recommission NX-Type.

Button text key: `STH_naval_museum.1003.a`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_explorer_nx"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_nx_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_explorer_nx
    OR = {
        AND = {
            has_technology = tech_starfleet_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_starfleet_society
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
        y_nx_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **The NX Project**
- **Not:** Country flag *"temp_drydock_fed_explorer_nx"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_explorer_nx"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

## Option 2 of 18: Retire NX-Type.

Button text key: `STH_naval_museum.1003.b`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_explorer_nx"* is set

### Shows if

The option is only shown if:

- Has researched **The NX Project**
- **Not:** Country flag *"temp_drydock_fed_explorer_nx"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_explorer_nx"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

### Flags set

`drydock_fed_explorer_nx`

## Option 3 of 18: Recommission Hoover-Class.

Button text key: `STH_naval_museum.1003.aa`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_explorer_hoover"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_hoover_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_explorer_hoover
    OR = {
        AND = {
            has_technology = tech_starfleet_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_starfleet_society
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
        y_hoover_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Advanced Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_explorer_hoover"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_explorer_hoover"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

## Option 4 of 18: Retire Hoover-Class.

Button text key: `STH_naval_museum.1003.bb`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_explorer_hoover"* is set

### Shows if

The option is only shown if:

- Has researched **Advanced Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_explorer_hoover"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_explorer_hoover"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

### Flags set

`drydock_fed_explorer_hoover`

## Option 5 of 18: Recommission Cardenas-Class.

Button text key: `STH_naval_museum.1003.c`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_explorer_cardenas"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_cardenas_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_explorer_cardenas
    OR = {
        AND = {
            has_technology = tech_starfleet_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_starfleet_society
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
        y_cardenas_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Advanced Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_explorer_cardenas"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_explorer_cardenas"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

## Option 6 of 18: Retire Cardenas-Class.

Button text key: `STH_naval_museum.1003.d`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_explorer_cardenas"* is set

### Shows if

The option is only shown if:

- Has researched **Advanced Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_explorer_cardenas"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_explorer_cardenas"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

### Flags set

`drydock_fed_explorer_cardenas`

## Option 7 of 18: Recommission Miranda-Class.

Button text key: `STH_naval_museum.1003.e`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_explorer_miranda"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_miranda_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_explorer_miranda
    OR = {
        AND = {
            has_technology = tech_starfleet_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_starfleet_society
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
        y_miranda_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Ares Project**
- **Not:** Country flag *"temp_drydock_fed_explorer_miranda"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_explorer_miranda"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

## Option 8 of 18: Retire Miranda-Class.

Button text key: `STH_naval_museum.1003.f`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_explorer_miranda"* is set

### Shows if

The option is only shown if:

- Has researched **Ares Project**
- **Not:** Country flag *"temp_drydock_fed_explorer_miranda"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_explorer_miranda"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

### Flags set

`drydock_fed_explorer_miranda`

## Option 9 of 18: Recommission New Orleans-Class.

Button text key: `STH_naval_museum.1003.g`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_explorer_new_orleans"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_new_orleans_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_explorer_new_orleans
    OR = {
        AND = {
            has_technology = tech_starfleet_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_starfleet_society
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
        y_new_orleans_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Galaxy Project Design Principles**
- **Not:** Country flag *"temp_drydock_fed_explorer_new_orleans"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_explorer_new_orleans"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

## Option 10 of 18: Retire New Orleans-Class.

Button text key: `STH_naval_museum.1003.h`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_explorer_new_orleans"* is set

### Shows if

The option is only shown if:

- Has researched **Galaxy Project Design Principles**
- **Not:** Country flag *"temp_drydock_fed_explorer_new_orleans"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_explorer_new_orleans"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

### Flags set

`drydock_fed_explorer_new_orleans`

## Option 11 of 18: Recommission Cheyenne-Class.

Button text key: `STH_naval_museum.1003.i`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_explorer_cheyenne"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_cheyenne_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_explorer_cheyenne
    OR = {
        AND = {
            has_technology = tech_starfleet_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_starfleet_society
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
        y_cheyenne_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Galaxy Project Design Principles**
- **Not:** Country flag *"temp_drydock_fed_explorer_cheyenne"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_explorer_cheyenne"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

## Option 12 of 18: Retire Cheyenne-Class.

Button text key: `STH_naval_museum.1003.j`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_explorer_cheyenne"* is set

### Shows if

The option is only shown if:

- Has researched **Galaxy Project Design Principles**
- **Not:** Country flag *"temp_drydock_fed_explorer_cheyenne"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_explorer_cheyenne"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

### Flags set

`drydock_fed_explorer_cheyenne`

## Option 13 of 18: Recommission Intrepid-Class.

Button text key: `STH_naval_museum.1003.k`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_explorer_intrepid_class"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_intrepid_class_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_explorer_intrepid_class
    OR = {
        AND = {
            has_technology = tech_starfleet_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_starfleet_society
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
        y_intrepid_class_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Streamlined Hull Design**
- **Not:** Country flag *"temp_drydock_fed_explorer_intrepid_class"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_explorer_intrepid_class"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

## Option 14 of 18: Retire Intrepid-Class.

Button text key: `STH_naval_museum.1003.l`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_explorer_intrepid_class"* is set

### Shows if

The option is only shown if:

- Has researched **Streamlined Hull Design**
- **Not:** Country flag *"temp_drydock_fed_explorer_intrepid_class"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_explorer_intrepid_class"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

### Flags set

`drydock_fed_explorer_intrepid_class`

## Option 15 of 18: Recommission Lamarr-Class.

Button text key: `STH_naval_museum.1003.lama`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_explorer_lamarr"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Starfleet Historical Society**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_lamarr_class_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_explorer_lamarr
    OR = {
        AND = {
            has_technology = tech_starfleet_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_starfleet_society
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
        y_lamarr_class_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Treats from the Delta Quadrant**
- **Not:** Country flag *"temp_drydock_fed_explorer_lamarr"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_explorer_lamarr"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

## Option 16 of 18: Retire Lamarr-Class.

Button text key: `STH_naval_museum.1003.lamb`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_explorer_lamarr"* is set

### Shows if

The option is only shown if:

- Has researched **Treats from the Delta Quadrant**
- **Not:** Country flag *"temp_drydock_fed_explorer_lamarr"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_explorer_lamarr"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

### Flags set

`drydock_fed_explorer_lamarr`

## Option 17 of 18: Back.

Button text key: `STH_naval_museum.1003.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 18 of 18: Goodbye.

Button text key: `STH_naval_museum.1003.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (4)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 7 "Show Long-Range Explorers."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`) - via option 1 "Recommission NX-Type.", option 2 "Retire NX-Type.", option 3 "Recommission Hoover-Class.", option 4 "Retire Hoover-Class.", option 5 "Recommission Cardenas-Class.", option 6 "Retire Cardenas-Class.", option 7 "Recommission Miranda-Class.", option 8 "Retire Miranda-Class.", option 9 "Recommission New Orleans-Class.", option 10 "Retire New Orleans-Class.", option 11 "Recommission Cheyenne-Class.", option 12 "Retire Cheyenne-Class.", option 13 "Recommission Intrepid-Class.", option 14 "Retire Intrepid-Class.", option 15 "Recommission Lamarr-Class.", option 16 "Retire Lamarr-Class."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`) - via option 13 "Recommission Springfield-Class.", option 14 "Retire Springfield-Class."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`) - via option 15 "Recommission Sovereign-Class.", option 16 "Retire Sovereign-Class.", option 17 "Recommission Odyssey-Class.", option 18 "Retire Odyssey-Class.", option 19 "Recommission Inquiry-Class.", option 20 "Retire Inquiry-Class."

## Triggers (2)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 17
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10, option 11, option 12, option 13, option 14, option 15, option 16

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
- depth 9: [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)
- depth 10: [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`) <- **this event**

## Flags set by this event

`drydock_fed_explorer_cardenas`, `drydock_fed_explorer_cheyenne`, `drydock_fed_explorer_hoover`, `drydock_fed_explorer_intrepid_class`, `drydock_fed_explorer_lamarr`, `drydock_fed_explorer_miranda`, `drydock_fed_explorer_new_orleans`, `drydock_fed_explorer_nx`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
