# Starfleet Historical Society

- **Type:** Event
- **ID:** `STH_naval_museum.1005`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1005](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Starfleet Historical Society (text key `STH_naval_museum.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

Taking the class name from the ancient naval warships heavy cruiser is a type of cruiser starship designed for long range and high speed with their intended targets being other cruisers and smaller vessels. The last ancient heavy cruiser in existence is the USS Salem, now a carefully preserved museum ship in Quincy, Massachusetts. Commissioned in 1949, she was the Earth's last heavy cruiser to enter service and the only one still in existence. She was decommissioned in 1959, after serving in the Atlantic and Mediterranean. Please select the Heavy Cruiser class you wish to Recommission.

Obsolete ship classes will automatically be retired into the museum, they will still be designable for 5 years after being retired. Once they have been fully retired, we can recommission old ship classes again, consuming one slot of the Recommissioned Ship Classes Roster. Recommissioning old ship classes requires a huge amount of personnel to maintain production, resulting in a 5 year cooldown period before we are able to retire this class again.

Slots: \[root.GetMuseumNumber\]/\[root.GetMuseumMax\]

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*

## Options (22)

1. Recommission Yorktown-Class.
2. Retire Yorktown-Class.
3. Recommission Nimitz-Class.
4. Retire Nimitz-Class.
5. Recommission Ares-Class.
6. Retire Ares-Class.
7. Recommission Proxima-Class.
8. Retire Proxima-Class.
9. Recommission Shangri-La Class.
10. Retire Shangri-La Class.
11. Recommission Constitution-Class.
12. Retire Constitution-Class.
13. Recommission Nebula-Class.
14. Retire Nebula-Class.
15. Recommission Sovereign-Class.
16. Retire Sovereign-Class.
17. Recommission Odyssey-Class.
18. Retire Odyssey-Class.
19. Recommission Inquiry-Class.
20. Retire Inquiry-Class.
21. Back.
22. Goodbye.

## Option 1 of 22: Recommission Yorktown-Class.

Button text key: `STH_naval_museum.1005.g`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_heavy_cruiser_yorktown"* is set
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
  - `y_yorktown_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_heavy_cruiser_yorktown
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
        y_yorktown_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_yorktown"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_heavy_cruiser_yorktown"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1005](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`)

## Option 2 of 22: Retire Yorktown-Class.

Button text key: `STH_naval_museum.1005.h`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_heavy_cruiser_yorktown"* is set

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_yorktown"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_heavy_cruiser_yorktown"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1005](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`)

### Flags set

`drydock_fed_heavy_cruiser_yorktown`

## Option 3 of 22: Recommission Nimitz-Class.

Button text key: `STH_naval_museum.1005.aa`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_heavy_cruiser_nimitz"* is set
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
  - `y_nimitz_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_heavy_cruiser_nimitz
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
        y_nimitz_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Heavy Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_nimitz"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_heavy_cruiser_nimitz"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1005](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`)

## Option 4 of 22: Retire Nimitz-Class.

Button text key: `STH_naval_museum.1005.bb`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_heavy_cruiser_nimitz"* is set

### Shows if

The option is only shown if:

- Has researched **Heavy Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_nimitz"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_heavy_cruiser_nimitz"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1005](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`)

### Flags set

`drydock_fed_heavy_cruiser_nimitz`

## Option 5 of 22: Recommission Ares-Class.

Button text key: `STH_naval_museum.1005.a`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_heavy_cruiser_ares"* is set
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
  - `y_ares_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_heavy_cruiser_ares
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
        y_ares_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Is Tng Era: **no**
- Has researched **Ares Project**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_ares"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_heavy_cruiser_ares"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1005](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`)

## Option 6 of 22: Retire Ares-Class.

Button text key: `STH_naval_museum.1005.b`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_heavy_cruiser_ares"* is set

### Shows if

The option is only shown if:

- Is Tng Era: **no**
- Has researched **Ares Project**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_ares"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_heavy_cruiser_ares"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1005](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`)

### Flags set

`drydock_fed_heavy_cruiser_ares`

## Option 7 of 22: Recommission Proxima-Class.

Button text key: `STH_naval_museum.1005.o`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_heavy_cruiser_proxima"* is set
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
  - `y_proxima_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_heavy_cruiser_proxima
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
        y_proxima_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Is Tng Era: OR Has researched **Proxima Class Experimental Battleship**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_proxima"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_heavy_cruiser_proxima"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1005](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md)
  - **If the following is true:**
    - Is Tng Era: **yes**
    - **Not:** Has researched **Proxima Class Experimental Battleship**
  - **Then do:**
    - **Give Technology:**
      - Tech: Proxima Class Experimental Battleship
      - Message: **no**
    - **Give Technology:**
      - Tech: Proxima Class Refit Blueprints
      - Message: **no**

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`)

## Option 8 of 22: Retire Proxima-Class.

Button text key: `STH_naval_museum.1005.p`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_heavy_cruiser_proxima"* is set

### Shows if

The option is only shown if:

- Has researched **Proxima Class Experimental Battleship**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_proxima"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_heavy_cruiser_proxima"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1005](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`)

### Flags set

`drydock_fed_heavy_cruiser_proxima`

## Option 9 of 22: Recommission Shangri-La Class.

Button text key: `STH_naval_museum.1005.shang1`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_heavy_cruiser_shangri_la"* is set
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
  - `y_shangri_la_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_heavy_cruiser_shangri_la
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
        y_shangri_la_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Krause Inspired Design Aesthetics**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_shangri_la"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_heavy_cruiser_shangri_la"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1005](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`)

## Option 10 of 22: Retire Shangri-La Class.

Button text key: `STH_naval_museum.1005.shang2`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_heavy_cruiser_shangri_la"* is set

### Shows if

The option is only shown if:

- Has researched **Krause Inspired Design Aesthetics**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_shangri_la"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_heavy_cruiser_shangri_la"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1005](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`)

### Flags set

`drydock_fed_heavy_cruiser_shangri_la`

## Option 11 of 22: Recommission Constitution-Class.

Button text key: `STH_naval_museum.1005.c`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_heavy_cruiser_constitution"* is set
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
  - `y_constitution_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_heavy_cruiser_constitution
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
        y_constitution_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Advanced Cruiser Blueprints** OR Is Tng Era:
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_constitution"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_heavy_cruiser_constitution"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1005](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md)
  - **If the following is true:**
    - Is Tng Era: **yes**
    - **Not:** Has researched **Advanced Cruiser Blueprints**
  - **Then do:**
    - **Give Technology:**
      - Tech: Advanced Cruiser Blueprints
      - Message: **no**
    - **Give Technology:**
      - Tech: The Grand Experiment
      - Message: **no**
    - **Give Technology:**
      - Tech: Advanced Field Prototypes
      - Message: **no**

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`)

## Option 12 of 22: Retire Constitution-Class.

Button text key: `STH_naval_museum.1005.d`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_heavy_cruiser_constitution"* is set

### Shows if

The option is only shown if:

- Has researched **Advanced Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_constitution"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_heavy_cruiser_constitution"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1005](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`)

### Flags set

`drydock_fed_heavy_cruiser_constitution`

## Option 13 of 22: Recommission Nebula-Class.

Button text key: `STH_naval_museum.1004.g`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_heavy_cruiser_nebula"* is set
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
  - `y_nebula_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_heavy_cruiser_nebula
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
        y_nebula_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **The Galaxy Project**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_nebula"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_heavy_cruiser_nebula"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

## Option 14 of 22: Retire Nebula-Class.

Button text key: `STH_naval_museum.1004.h`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_heavy_cruiser_nebula"* is set

### Shows if

The option is only shown if:

- Has researched **The Galaxy Project**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_nebula"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_heavy_cruiser_nebula"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

### Flags set

`drydock_fed_heavy_cruiser_nebula`

## Option 15 of 22: Recommission Sovereign-Class.

Button text key: `STH_naval_museum.1005.i`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_heavy_cruiser_sovereign"* is set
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
  - `y_sovereign_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_heavy_cruiser_sovereign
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
        y_sovereign_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Streamlined Hull Design**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_heavy_cruiser_sovereign"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

## Option 16 of 22: Retire Sovereign-Class.

Button text key: `STH_naval_museum.1005.j`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_heavy_cruiser_sovereign"* is set

### Shows if

The option is only shown if:

- Has researched **Streamlined Hull Design**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_heavy_cruiser_sovereign"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

### Flags set

`drydock_fed_heavy_cruiser_sovereign`

## Option 17 of 22: Recommission Odyssey-Class.

Button text key: `STH_naval_museum.1005.k`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_command_cruiser_odyssey"* is set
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
  - `y_odyssey_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_command_cruiser_odyssey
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
        y_odyssey_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Future-Tech Starship Design**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_command_cruiser_odyssey"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

## Option 18 of 22: Retire Odyssey-Class.

Button text key: `STH_naval_museum.1005.l`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_command_cruiser_odyssey"* is set

### Shows if

The option is only shown if:

- Has researched **Future-Tech Starship Design**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_command_cruiser_odyssey"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

### Flags set

`drydock_fed_command_cruiser_odyssey`

## Option 19 of 22: Recommission Inquiry-Class.

Button text key: `STH_naval_museum.1005.m`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_adv_heavy_cruiser_inquiry"* is set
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
  - `y_odyssey_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_adv_heavy_cruiser_inquiry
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
        y_odyssey_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Future-Tech Starship Design**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_adv_heavy_cruiser_inquiry"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

## Option 20 of 22: Retire Inquiry-Class.

Button text key: `STH_naval_museum.1005.n`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_adv_heavy_cruiser_inquiry"* is set

### Shows if

The option is only shown if:

- Has researched **Future-Tech Starship Design**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_adv_heavy_cruiser_inquiry"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

### Flags set

`drydock_fed_adv_heavy_cruiser_inquiry`

## Option 21 of 22: Back.

Button text key: `STH_naval_museum.1005.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 22 of 22: Goodbye.

Button text key: `STH_naval_museum.1005.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 9 "Show Heavy Cruisers."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`) - via option 1 "Recommission Yorktown-Class.", option 2 "Retire Yorktown-Class.", option 3 "Recommission Nimitz-Class.", option 4 "Retire Nimitz-Class.", option 5 "Recommission Ares-Class.", option 6 "Retire Ares-Class.", option 7 "Recommission Proxima-Class.", option 8 "Retire Proxima-Class.", option 9 "Recommission Shangri-La Class.", option 10 "Retire Shangri-La Class.", option 11 "Recommission Constitution-Class.", option 12 "Retire Constitution-Class."

## Triggers (4)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 21
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`) - from option 15, option 16, option 17, option 18, option 19, option 20
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`) - from option 13, option 14
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10, option 11, option 12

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
- depth 10: [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`) <- **this event**

## Flags set by this event

`drydock_fed_adv_heavy_cruiser_inquiry`, `drydock_fed_command_cruiser_odyssey`, `drydock_fed_heavy_cruiser_ares`, `drydock_fed_heavy_cruiser_constitution`, `drydock_fed_heavy_cruiser_nebula`, `drydock_fed_heavy_cruiser_nimitz`, `drydock_fed_heavy_cruiser_proxima`, `drydock_fed_heavy_cruiser_shangri_la`, `drydock_fed_heavy_cruiser_sovereign`, `drydock_fed_heavy_cruiser_yorktown`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
