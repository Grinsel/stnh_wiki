# Starfleet Historical Society

- **Type:** Event
- **ID:** `STH_naval_museum.1001`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1001](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Starfleet Historical Society (text key `STH_naval_museum.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

Frigates are small vessels designed for system defense duties and other limited operations. They are built for speed and maneuverability. Usually, frigates would fight in small numbers. The term frigate originated in the Mediterranean - Earth in the late 15th century, referring to a lighter galleass type ship with oars, sails and a light armament. Famous frigate the U.S.S. Constitution known as 'Old Ironsides' due to her sturdy construction, the oldest still intact ship in America serves as a museum in Boston, Massachusetts. Still afloat, she had an usually long service life, having remained in commission on and off between 1797 all the way to the Civil War, after which she was made a training ship and continued sailing periodically right up to her final decommissioning in 1881. Please select the Frigate class you wish to recommission.

Obsolete ship classes will automatically be retired into the museum, they will still be designable for 5 years after being retired. Once they have been fully retired, we can recommission old ship classes again, consuming one slot of the Recommissioned Ship Classes Roster. Recommissioning old ship classes requires a huge amount of personnel to maintain production, resulting in a 5 year cooldown period before we are able to retire this class again.

Slots: \[root.GetMuseumNumber\]/\[root.GetMuseumMax\]

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*

## Options (16)

1. Recommission Emmette-Class.
2. Retire Emmette-Class.
3. Recommission Discovery-Class.
4. Retire Discovery-Class.
5. Recommission Magee-Class.
6. Retire Magee-Class.
7. Recommission Saladin-Class.
8. Retire Saladin-Class.
9. Recommission Akula-Class.
10. Retire Akula-Class.
11. Recommission Challenger-Class.
12. Retire Challenger-Class.
13. Recommission California-Class.
14. Retire California-Class.
15. Back.
16. Goodbye.

## Option 1 of 16: Recommission Emmette-Class.

Button text key: `STH_naval_museum.1001.a`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_frigate_emette"* is set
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
  - `y_emette_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_frigate_emette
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
        y_emette_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Emmette-Type Frigate**
- **Not:** Country flag *"temp_drydock_fed_frigate_emette"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_frigate_emette"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

## Option 2 of 16: Retire Emmette-Class.

Button text key: `STH_naval_museum.1001.b`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_frigate_emette"* is set

### Shows if

The option is only shown if:

- Has researched **Emmette-Type Frigate**
- **Not:** Country flag *"temp_drydock_fed_frigate_emette"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_frigate_emette"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

### Flags set

`drydock_fed_frigate_emette`

## Option 3 of 16: Recommission Discovery-Class.

Button text key: `STH_naval_museum.1001.q`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_frigate_discovery"* is set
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
  - `y_discovery_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_frigate_discovery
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
        y_discovery_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **NX Discovery Plans**
- **Not:** Country flag *"temp_drydock_fed_frigate_discovery"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_frigate_discovery"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

## Option 4 of 16: Retire Discovery-Class.

Button text key: `STH_naval_museum.1001.r`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_frigate_discovery"* is set

### Shows if

The option is only shown if:

- Has researched **NX Discovery Plans**
- **Not:** Country flag *"temp_drydock_fed_frigate_discovery"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_frigate_discovery"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

### Flags set

`drydock_fed_frigate_discovery`

## Option 5 of 16: Recommission Magee-Class.

Button text key: `STH_naval_museum.1001.c`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_frigate_magee"* is set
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
  - `y_magee_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_frigate_magee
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
        y_magee_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Heavy Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_frigate_magee"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_frigate_magee"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

## Option 6 of 16: Retire Magee-Class.

Button text key: `STH_naval_museum.1001.d`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_frigate_magee"* is set

### Shows if

The option is only shown if:

- Has researched **Heavy Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_frigate_magee"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_frigate_magee"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

### Flags set

`drydock_fed_frigate_magee`

## Option 7 of 16: Recommission Saladin-Class.

Button text key: `STH_naval_museum.1001.e`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_frigate_saladin"* is set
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
  - `y_saladin_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_frigate_saladin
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
        y_saladin_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Heavy Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_frigate_saladin"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_frigate_saladin"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

## Option 8 of 16: Retire Saladin-Class.

Button text key: `STH_naval_museum.1001.f`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_frigate_saladin"* is set

### Shows if

The option is only shown if:

- Has researched **Heavy Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_frigate_saladin"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_frigate_saladin"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

### Flags set

`drydock_fed_frigate_saladin`

## Option 9 of 16: Recommission Akula-Class.

Button text key: `STH_naval_museum.1001.g`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_frigate_akula"* is set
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
  - `y_akula_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_frigate_akula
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
        y_akula_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Third Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_frigate_akula"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_frigate_akula"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

## Option 10 of 16: Retire Akula-Class.

Button text key: `STH_naval_museum.1001.h`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_frigate_akula"* is set

### Shows if

The option is only shown if:

- Has researched **Third Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_frigate_akula"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_frigate_akula"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

### Flags set

`drydock_fed_frigate_akula`

## Option 11 of 16: Recommission Challenger-Class.

Button text key: `STH_naval_museum.1001.i`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_frigate_challenger"* is set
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
  - `y_challenger_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_frigate_challenger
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
        y_challenger_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Third Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_frigate_challenger"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_frigate_challenger"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

## Option 12 of 16: Retire Challenger-Class.

Button text key: `STH_naval_museum.1001.j`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_frigate_challenger"* is set

### Shows if

The option is only shown if:

- Has researched **Third Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_frigate_challenger"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_frigate_challenger"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

### Flags set

`drydock_fed_frigate_challenger`

## Option 13 of 16: Recommission California-Class.

Button text key: `STH_naval_museum.1001.m`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_frigate_california"* is set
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
  - `y_california_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_frigate_california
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
        y_california_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Galaxy Project Design Principles**
- **Not:** Country flag *"temp_drydock_fed_frigate_california"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_frigate_california"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

## Option 14 of 16: Retire California-Class.

Button text key: `STH_naval_museum.1001.n`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_frigate_california"* is set

### Shows if

The option is only shown if:

- Has researched **Galaxy Project Design Principles**
- **Not:** Country flag *"temp_drydock_fed_frigate_california"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_frigate_california"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

### Flags set

`drydock_fed_frigate_california`

## Option 15 of 16: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 16 of 16: Goodbye.

Button text key: `STH_naval_museum.1001.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (3)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 5 "Show Frigates."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`) - via option 1 "Recommission Emmette-Class.", option 2 "Retire Emmette-Class.", option 3 "Recommission Discovery-Class.", option 4 "Retire Discovery-Class.", option 5 "Recommission Magee-Class.", option 6 "Retire Magee-Class.", option 7 "Recommission Saladin-Class.", option 8 "Retire Saladin-Class.", option 9 "Recommission Akula-Class.", option 10 "Retire Akula-Class.", option 11 "Recommission Challenger-Class.", option 12 "Retire Challenger-Class.", option 13 "Recommission California-Class.", option 14 "Retire California-Class."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`) - via option 17 "Recommission Sabre-Class.", option 18 "Retire Sabre-Class.", option 19 "Recommission Parliament-Class.", option 20 "Retire Parliament-Class.", option 21 "Recommission Reliant-Class.", option 22 "Retire Reliant-Class."

## Triggers (2)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 15
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10, option 11, option 12, option 13, option 14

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
- depth 10: [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`) <- **this event**

## Flags set by this event

`drydock_fed_frigate_akula`, `drydock_fed_frigate_california`, `drydock_fed_frigate_challenger`, `drydock_fed_frigate_discovery`, `drydock_fed_frigate_emette`, `drydock_fed_frigate_magee`, `drydock_fed_frigate_saladin`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
