# Starfleet Historical Society

- **Type:** Event
- **ID:** `STH_naval_museum.3010`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.3010](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.3010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Starfleet Historical Society (text key `STH_naval_museum.3010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

Federation Scouts a fast nimble ships designed to operate at the fringes of Starfleet territory. Once these ship designs have served their time they can be retired.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*

## Options (16)

1. Recommission Frontier-Class.
2. Retire Frontier-Class.
3. Recommission Malachowski-Class.
4. Retire Malachowski-Class.
5. Recommission Daedalus-Class.
6. Retire Daedalus-Class.
7. Recommission Oberth-Class.
8. Retire Oberth-Class.
9. Recommission Akyazi-Class.
10. Retire Akyazi-Class.
11. Recommission Freedom-Class.
12. Retire Freedom-Class.
13. Recommission Olympic-Class.
14. Retire Olympic-Class.
15. Back.
16. Goodbye.

## Option 1 of 16: Recommission Frontier-Class.

Button text key: `STH_naval_museum.3010.a`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_scout_freedom"* is set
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
  - `y_freedom_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_scout_freedom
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
        y_freedom_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Advanced Prototype**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_scout_freedom"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

## Option 2 of 16: Retire Frontier-Class.

Button text key: `STH_naval_museum.3010.b`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_scout_freedom"* is set

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Advanced Prototype**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_scout_freedom"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

### Flags set

`drydock_fed_scout_freedom`

## Option 3 of 16: Recommission Malachowski-Class.

Button text key: `STH_naval_museum.3010.c`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_scout_malachowski"* is set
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
  - `y_malachowski_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_scout_malachowski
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
        y_malachowski_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Advanced Prototype**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_scout_malachowski"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

## Option 4 of 16: Retire Malachowski-Class.

Button text key: `STH_naval_museum.3010.d`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_scout_malachowski"* is set

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Advanced Prototype**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_scout_malachowski"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

### Flags set

`drydock_fed_scout_malachowski`

## Option 5 of 16: Recommission Daedalus-Class.

Button text key: `STH_naval_museum.3010.e`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_scout_daedalus"* is set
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
  - `y_daedalus_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_scout_daedalus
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
        y_daedalus_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Civilian Ships Retooling**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_scout_daedalus"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

## Option 6 of 16: Retire Daedalus-Class.

Button text key: `STH_naval_museum.3010.f`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_scout_daedalus"* is set

### Shows if

The option is only shown if:

- Has researched **Civilian Ships Retooling**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_scout_daedalus"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

### Flags set

`drydock_fed_scout_daedalus`

## Option 7 of 16: Recommission Oberth-Class.

Button text key: `STH_naval_museum.3010.g`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_scout_oberth"* is set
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
  - `y_oberth_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_scout_oberth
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
        y_oberth_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Civilian Industries**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_scout_oberth"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

## Option 8 of 16: Retire Oberth-Class.

Button text key: `STH_naval_museum.3010.h`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_scout_oberth"* is set

### Shows if

The option is only shown if:

- Has researched **Civilian Industries**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_scout_oberth"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

### Flags set

`drydock_fed_scout_oberth`

## Option 9 of 16: Recommission Akyazi-Class.

Button text key: `STH_naval_museum.3010.m`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_scout_akyazi"* is set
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
  - `y_akyazi_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_scout_akyazi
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
        y_akyazi_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Border Patrol Scout**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_scout_akyazi"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

## Option 10 of 16: Retire Akyazi-Class.

Button text key: `STH_naval_museum.3010.n`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_scout_akyazi"* is set

### Shows if

The option is only shown if:

- Has researched **Border Patrol Scout**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_scout_akyazi"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

### Flags set

`drydock_fed_scout_akyazi`

## Option 11 of 16: Recommission Freedom-Class.

Button text key: `STH_naval_museum.3010.k`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_scout_freedom_tng"* is set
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
  - `y_freedom_tng_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_scout_freedom_tng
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
        y_freedom_tng_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **The Galaxy Project**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_scout_freedom_tng"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

## Option 12 of 16: Retire Freedom-Class.

Button text key: `STH_naval_museum.3010.l`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_scout_freedom_tng"* is set

### Shows if

The option is only shown if:

- Has researched **The Galaxy Project**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_scout_freedom_tng"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

### Flags set

`drydock_fed_scout_freedom_tng`

## Option 13 of 16: Recommission Olympic-Class.

Button text key: `STH_naval_museum.3010.i`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_scout_olympic"* is set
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
  - `y_olympic_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_scout_olympic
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
        y_olympic_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Streamlined Hull Design**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_scout_olympic"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

## Option 14 of 16: Retire Olympic-Class.

Button text key: `STH_naval_museum.3010.j`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_scout_olympic"* is set

### Shows if

The option is only shown if:

- Has researched **Streamlined Hull Design**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_scout_olympic"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

### Flags set

`drydock_fed_scout_olympic`

## Option 15 of 16: Back.

Button text key: `STH_naval_museum.1004.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 16 of 16: Goodbye.

Button text key: `STH_naval_museum.1004.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 3 "Show Scouts."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`) - via option 1 "Recommission Frontier-Class.", option 2 "Retire Frontier-Class.", option 3 "Recommission Malachowski-Class.", option 4 "Retire Malachowski-Class.", option 5 "Recommission Daedalus-Class.", option 6 "Retire Daedalus-Class.", option 7 "Recommission Oberth-Class.", option 8 "Retire Oberth-Class.", option 9 "Recommission Akyazi-Class.", option 10 "Retire Akyazi-Class.", option 11 "Recommission Freedom-Class.", option 12 "Retire Freedom-Class.", option 13 "Recommission Olympic-Class.", option 14 "Retire Olympic-Class."

## Triggers (2)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 15
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10, option 11, option 12, option 13, option 14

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
- depth 10: [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`) <- **this event**

## Flags set by this event

`drydock_fed_scout_akyazi`, `drydock_fed_scout_daedalus`, `drydock_fed_scout_freedom`, `drydock_fed_scout_freedom_tng`, `drydock_fed_scout_malachowski`, `drydock_fed_scout_oberth`, `drydock_fed_scout_olympic`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
