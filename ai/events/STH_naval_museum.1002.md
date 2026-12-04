# Starfleet Historical Society

- **Type:** Event
- **ID:** `STH_naval_museum.1002`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1002](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Starfleet Historical Society (text key `STH_naval_museum.1002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

A light cruiser is a type of small- to medium-sized multipurpose starship. Through the history they have served in a variety of roles, primarily as convoy escorts and destroyer command ships, but also as scouts and fleet support vessels for battle fleets. On Earth the first small steam-powered cruisers were built for the British Royal Navy with HMS Mercury launched in 1878. Germany took a lead in small cruiser design in the 1890s, building a class of fast cruisers - the Gazelle class - copied by other Earth nations. Please select the Light Cruiser class you wish to Recommission.

Obsolete ship classes will automatically be retired into the museum, they will still be designable for 5 years after being retired. Once they have been fully retired, we can recommission old ship classes again, consuming one slot of the Recommissioned Ship Classes Roster. Recommissioning old ship classes requires a huge amount of personnel to maintain production, resulting in a 5 year cooldown period before we are able to retire this class again.

Slots: \[root.GetMuseumNumber\]/\[root.GetMuseumMax\]

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*

## Options (24)

1. Recommission Intrepid-Type.
2. Retire Intrepid-Type.
3. Recommission Bonaventure-Class.
4. Retire Bonaventure-Class.
5. Recommission Shepard-Class.
6. Retire Shepard-Class.
7. Recommission Kelvin-Class.
8. Retire Kelvin-Class.
9. Recommission Centaur-Class.
10. Retire Centaur-Class.
11. Recommission Curry-Class.
12. Retire Curry-Class.
13. Recommission Niagara-Class.
14. Retire Niagara-Class.
15. Recommission Steamrunner-Class.
16. Retire Steamrunner-Class.
17. Recommission Sabre-Class.
18. Retire Sabre-Class.
19. Recommission Parliament-Class.
20. Retire Parliament-Class.
21. Recommission Reliant-Class.
22. Retire Reliant-Class.
23. Back.
24. Goodbye.

## Option 1 of 24: Recommission Intrepid-Type.

Button text key: `STH_naval_museum.1002.a`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_intrepid_type"* is set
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
  - `y_intrepid_type_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_intrepid_type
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
        y_intrepid_type_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Light Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_intrepid_type"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_intrepid_type"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

## Option 2 of 24: Retire Intrepid-Type.

Button text key: `STH_naval_museum.1002.b`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_intrepid_type"* is set

### Shows if

The option is only shown if:

- Has researched **Light Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_intrepid_type"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_intrepid_type"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

### Flags set

`drydock_fed_light_cruiser_intrepid_type`

## Option 3 of 24: Recommission Bonaventure-Class.

Button text key: `STH_naval_museum.1002.c`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_bonaventure"* is set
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
  - `y_bonaventure_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_bonaventure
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
        y_bonaventure_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Light Cruiser Advanced Prototype**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_bonaventure"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_bonaventure"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

## Option 4 of 24: Retire Bonaventure-Class.

Button text key: `STH_naval_museum.1002.d`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_bonaventure"* is set

### Shows if

The option is only shown if:

- Has researched **Light Cruiser Advanced Prototype**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_bonaventure"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_bonaventure"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

### Flags set

`drydock_fed_light_cruiser_bonaventure`

## Option 5 of 24: Recommission Shepard-Class.

Button text key: `STH_naval_museum.1002.q`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_shepard"* is set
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
  - `y_shepard_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_shepard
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
        y_shepard_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Heavy Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_shepard"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_shepard"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

## Option 6 of 24: Retire Shepard-Class.

Button text key: `STH_naval_museum.1002.r`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_shepard"* is set

### Shows if

The option is only shown if:

- Has researched **Heavy Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_shepard"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_shepard"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

### Flags set

`drydock_fed_light_cruiser_shepard`

## Option 7 of 24: Recommission Kelvin-Class.

Button text key: `STH_naval_museum.1002.g`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_kelvin"* is set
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
  - `y_kelvin_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_kelvin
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
        y_kelvin_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Next Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_kelvin"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_kelvin"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

## Option 8 of 24: Retire Kelvin-Class.

Button text key: `STH_naval_museum.1002.h`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_kelvin"* is set

### Shows if

The option is only shown if:

- Has researched **Next Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_kelvin"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_kelvin"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

### Flags set

`drydock_fed_light_cruiser_kelvin`

## Option 9 of 24: Recommission Centaur-Class.

Button text key: `STH_naval_museum.1002.i`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_centaur"* is set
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
  - `y_centaur_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_centaur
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
        y_centaur_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Third Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_centaur"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_centaur"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

## Option 10 of 24: Retire Centaur-Class.

Button text key: `STH_naval_museum.1002.j`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_centaur"* is set

### Shows if

The option is only shown if:

- Has researched **Third Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_centaur"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_centaur"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

### Flags set

`drydock_fed_light_cruiser_centaur`

## Option 11 of 24: Recommission Curry-Class.

Button text key: `STH_naval_museum.1002.k`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_curry_type"* is set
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
  - `y_curry_type_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_curry_type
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
        y_curry_type_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_curry_type"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_curry_type"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

## Option 12 of 24: Retire Curry-Class.

Button text key: `STH_naval_museum.1002.l`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_curry_type"* is set

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_curry_type"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_curry_type"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

### Flags set

`drydock_fed_light_cruiser_curry_type`

## Option 13 of 24: Recommission Niagara-Class.

Button text key: `STH_naval_museum.1002.m`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_niagara"* is set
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
  - `y_niagara_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_niagara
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
        y_niagara_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Galaxy Project Design Principles**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_niagara"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_niagara"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

## Option 14 of 24: Retire Niagara-Class.

Button text key: `STH_naval_museum.1002.n`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_niagara"* is set

### Shows if

The option is only shown if:

- Has researched **Galaxy Project Design Principles**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_niagara"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_niagara"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

### Flags set

`drydock_fed_light_cruiser_niagara`

## Option 15 of 24: Recommission Steamrunner-Class.

Button text key: `STH_naval_museum.1002.o`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_steamrunner"* is set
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
  - `y_steamrunner_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_steamrunner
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
        y_steamrunner_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Small Starship Retooling Phase**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_steamrunner"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_steamrunner"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

## Option 16 of 24: Retire Steamrunner-Class.

Button text key: `STH_naval_museum.1002.p`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_steamrunner"* is set

### Shows if

The option is only shown if:

- Has researched **Small Starship Retooling Phase**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_steamrunner"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_steamrunner"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

### Flags set

`drydock_fed_light_cruiser_steamrunner`

## Option 17 of 24: Recommission Sabre-Class.

Button text key: `STH_naval_museum.1001.o`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_saber"* is set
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
  - `y_saber_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_saber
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
        y_saber_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Small Starship Retooling Phase**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_saber"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_saber"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

## Option 18 of 24: Retire Sabre-Class.

Button text key: `STH_naval_museum.1001.p`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_saber"* is set

### Shows if

The option is only shown if:

- Has researched **Small Starship Retooling Phase**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_saber"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_saber"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

### Flags set

`drydock_fed_light_cruiser_saber`

## Option 19 of 24: Recommission Parliament-Class.

Button text key: `STH_naval_museum.1001.s`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_parliament"* is set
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
  - `y_parliament_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_parliament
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
        y_parliament_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Small Starship Retooling Phase**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_parliament"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_parliament"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

## Option 20 of 24: Retire Parliament-Class.

Button text key: `STH_naval_museum.1001.t`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_parliament"* is set

### Shows if

The option is only shown if:

- Has researched **Small Starship Retooling Phase**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_parliament"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_parliament"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

### Flags set

`drydock_fed_light_cruiser_parliament`

## Option 21 of 24: Recommission Reliant-Class.

Button text key: `STH_naval_museum.1001.u`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_reliant"* is set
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
  - `y_reliant_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_reliant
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
        y_reliant_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Typhon Class Carrier**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_reliant"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_reliant"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

## Option 22 of 24: Retire Reliant-Class.

Button text key: `STH_naval_museum.1001.v`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_reliant"* is set

### Shows if

The option is only shown if:

- Has researched **Typhon Class Carrier**
- **Not:** Country flag *"temp_drydock_fed_light_cruiser_reliant"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_reliant"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

### Flags set

`drydock_fed_light_cruiser_reliant`

## Option 23 of 24: Back.

Button text key: `STH_naval_museum.1002.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 24 of 24: Goodbye.

Button text key: `STH_naval_museum.1002.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 6 "Show Light Cruisers."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`) - via option 1 "Recommission Intrepid-Type.", option 2 "Retire Intrepid-Type.", option 3 "Recommission Bonaventure-Class.", option 4 "Retire Bonaventure-Class.", option 5 "Recommission Shepard-Class.", option 6 "Retire Shepard-Class.", option 7 "Recommission Kelvin-Class.", option 8 "Retire Kelvin-Class.", option 9 "Recommission Centaur-Class.", option 10 "Retire Centaur-Class.", option 11 "Recommission Curry-Class.", option 12 "Retire Curry-Class.", option 13 "Recommission Niagara-Class.", option 14 "Retire Niagara-Class.", option 15 "Recommission Steamrunner-Class.", option 16 "Retire Steamrunner-Class."

## Triggers (3)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 23
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`) - from option 17, option 18, option 19, option 20, option 21, option 22
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10, option 11, option 12, option 13, option 14, option 15, option 16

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
- depth 10: [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`) <- **this event**

## Flags set by this event

`drydock_fed_light_cruiser_bonaventure`, `drydock_fed_light_cruiser_centaur`, `drydock_fed_light_cruiser_curry_type`, `drydock_fed_light_cruiser_intrepid_type`, `drydock_fed_light_cruiser_kelvin`, `drydock_fed_light_cruiser_niagara`, `drydock_fed_light_cruiser_parliament`, `drydock_fed_light_cruiser_reliant`, `drydock_fed_light_cruiser_saber`, `drydock_fed_light_cruiser_shepard`, `drydock_fed_light_cruiser_steamrunner`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
