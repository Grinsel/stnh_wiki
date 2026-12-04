# Starfleet Historical Society

- **Type:** Event
- **ID:** `STH_naval_museum.3020`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.3020](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.3020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Starfleet Historical Society (text key `STH_naval_museum.3020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

Federation Support Craft operate from Starbases and Outposts. Once these ship designs have served their time they can be retired.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*

## Options (18)

1. Recommission Shuttlepod.
2. Retire Shuttlepod.
3. Recommission Type C Shuttle.
4. Retire Type C Shuttle.
5. Recommission Type F Shuttle.
6. Retire Type F Shuttle.
7. Recommission Type 7 Shuttle.
8. Retire Type 7 Shuttle.
9. Recommission Danube-Class.
10. Retire Danube-Class.
11. Recommission NX Beta-Class.
12. Retire NX Beta-Class.
13. Recommission Galileo-Class.
14. Retire Galileo-Class.
15. Recommission Peregrine-Class.
16. Retire Peregrine-Class.
17. Back.
18. Goodbye.

## Option 1 of 18: Recommission Shuttlepod.

Button text key: `STH_naval_museum.3020.a`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_shuttle_shuttlepod"* is set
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
  - `y_shuttlepod_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_shuttle_shuttlepod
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
        y_shuttlepod_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Shuttlepod**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_shuttle_shuttlepod"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

## Option 2 of 18: Retire Shuttlepod.

Button text key: `STH_naval_museum.3020.b`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_shuttle_shuttlepod"* is set

### Shows if

The option is only shown if:

- Has researched **Shuttlepod**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_shuttle_shuttlepod"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

### Flags set

`drydock_fed_shuttle_shuttlepod`

## Option 3 of 18: Recommission Type C Shuttle.

Button text key: `STH_naval_museum.3020.c`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_shuttle_class_c_shuttle"* is set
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
  - `y_typec_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_shuttle_class_c_shuttle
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
        y_typec_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Advanced Cruiser Blueprints**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_shuttle_class_c_shuttle"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

## Option 4 of 18: Retire Type C Shuttle.

Button text key: `STH_naval_museum.3020.d`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_shuttle_class_c_shuttle"* is set

### Shows if

The option is only shown if:

- Has researched **Advanced Cruiser Blueprints**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_shuttle_class_c_shuttle"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

### Flags set

`drydock_fed_shuttle_class_c_shuttle`

## Option 5 of 18: Recommission Type F Shuttle.

Button text key: `STH_naval_museum.3020.e`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_shuttle_class_f_shuttle"* is set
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
  - `y_typef_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_shuttle_class_f_shuttle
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
        y_typef_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Class F Shuttlecraft**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_shuttle_class_f_shuttle"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

## Option 6 of 18: Retire Type F Shuttle.

Button text key: `STH_naval_museum.3020.f`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_shuttle_class_f_shuttle"* is set

### Shows if

The option is only shown if:

- Has researched **Class F Shuttlecraft**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_shuttle_class_f_shuttle"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

### Flags set

`drydock_fed_shuttle_class_f_shuttle`

## Option 7 of 18: Recommission Type 7 Shuttle.

Button text key: `STH_naval_museum.3020.g`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_shuttle_type_7_shuttle"* is set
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
  - `y_type7_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_shuttle_type_7_shuttle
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
        y_type7_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Type 7 Shuttlecraft**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_shuttle_type_7_shuttle"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

## Option 8 of 18: Retire Type 7 Shuttle.

Button text key: `STH_naval_museum.3020.h`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_shuttle_type_7_shuttle"* is set

### Shows if

The option is only shown if:

- Has researched **Type 7 Shuttlecraft**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_shuttle_type_7_shuttle"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

### Flags set

`drydock_fed_shuttle_type_7_shuttle`

## Option 9 of 18: Recommission Danube-Class.

Button text key: `STH_naval_museum.3020.i`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_runabout_danube"* is set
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
  - `y_danube_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_runabout_danube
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
        y_danube_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Danube-Class Runabout**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_runabout_danube"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

## Option 10 of 18: Retire Danube-Class.

Button text key: `STH_naval_museum.3020.j`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_runabout_danube"* is set

### Shows if

The option is only shown if:

- Has researched **Danube-Class Runabout**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_runabout_danube"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

### Flags set

`drydock_fed_runabout_danube`

## Option 11 of 18: Recommission NX Beta-Class.

Button text key: `STH_naval_museum.3020.o`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_attack_wing_nx_beta"* is set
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
  - `y_nx_beta_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_attack_wing_nx_beta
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
        y_nx_beta_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **NX Beta Blueprints**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_attack_wing_nx_beta"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

## Option 12 of 18: Retire NX Beta-Class.

Button text key: `STH_naval_museum.3020.p`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_attack_wing_nx_beta"* is set

### Shows if

The option is only shown if:

- Has researched **NX Beta Blueprints**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_attack_wing_nx_beta"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

### Flags set

`drydock_fed_attack_wing_nx_beta`

## Option 13 of 18: Recommission Galileo-Class.

Button text key: `STH_naval_museum.3020.k`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_attack_wing_galileo"* is set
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
  - `y_galileo_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_attack_wing_galileo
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
        y_galileo_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Class F Shuttlecraft**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_attack_wing_galileo"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

## Option 14 of 18: Retire Galileo-Class.

Button text key: `STH_naval_museum.3020.l`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_attack_wing_galileo"* is set

### Shows if

The option is only shown if:

- Has researched **Class F Shuttlecraft**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_attack_wing_galileo"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

### Flags set

`drydock_fed_attack_wing_galileo`

## Option 15 of 18: Recommission Peregrine-Class.

Button text key: `STH_naval_museum.3020.m`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_attack_wing_peregrine"* is set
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
  - `y_peregrine_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_attack_wing_peregrine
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
        y_peregrine_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Peregrine Assault Fighter**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_attack_wing_peregrine"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

## Option 16 of 18: Retire Peregrine-Class.

Button text key: `STH_naval_museum.3020.n`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_attack_wing_peregrine"* is set

### Shows if

The option is only shown if:

- Has researched **Peregrine Assault Fighter**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_attack_wing_peregrine"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

### Flags set

`drydock_fed_attack_wing_peregrine`

## Option 17 of 18: Back.

Button text key: `STH_naval_museum.1004.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 18 of 18: Goodbye.

Button text key: `STH_naval_museum.1004.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 4 "Show Support Craft."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`) - via option 1 "Recommission Shuttlepod.", option 2 "Retire Shuttlepod.", option 3 "Recommission Type C Shuttle.", option 4 "Retire Type C Shuttle.", option 5 "Recommission Type F Shuttle.", option 6 "Retire Type F Shuttle.", option 7 "Recommission Type 7 Shuttle.", option 8 "Retire Type 7 Shuttle.", option 9 "Recommission Danube-Class.", option 10 "Retire Danube-Class.", option 11 "Recommission NX Beta-Class.", option 12 "Retire NX Beta-Class.", option 13 "Recommission Galileo-Class.", option 14 "Retire Galileo-Class.", option 15 "Recommission Peregrine-Class.", option 16 "Retire Peregrine-Class."

## Triggers (2)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 17
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10, option 11, option 12, option 13, option 14, option 15, option 16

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
- depth 10: [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`) <- **this event**

## Flags set by this event

`drydock_fed_attack_wing_galileo`, `drydock_fed_attack_wing_nx_beta`, `drydock_fed_attack_wing_peregrine`, `drydock_fed_runabout_danube`, `drydock_fed_shuttle_class_c_shuttle`, `drydock_fed_shuttle_class_f_shuttle`, `drydock_fed_shuttle_shuttlepod`, `drydock_fed_shuttle_type_7_shuttle`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
