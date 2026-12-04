# Starfleet Historical Society

- **Type:** Event
- **ID:** `STH_naval_museum.1004`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1004](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Starfleet Historical Society (text key `STH_naval_museum.1004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

The rise of the Multi-Mission Vessel class has mirrored the evolving nature of maritime power in the 21st century on Earth. Dr. Gareth Evans reports on how high-tech craft, capable of undertaking various roles, were becoming the mainstay of 21st century navies. Over the history the Multi-Mission Vessels addressed the evolving nature of naval and later interstellar warfare, facing also challenges such a smuggling and piracy. Please select the Multi-Mission Vessel class you wish to Commission.

Obsolete ship classes will automatically be retired into the museum, they will still be designable for 5 years after being retired. Once they have been fully retired, we can recommission old ship classes again, consuming one slot of the Recommissioned Ship Classes Roster. Recommissioning old ship classes requires a huge amount of personnel to maintain production, resulting in a 5 year cooldown period before we are able to retire this class again.

Slots: \[root.GetMuseumNumber\]/\[root.GetMuseumMax\]

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*

## Options (22)

1. Recommission Poseidon-Class.
2. Retire Poseidon-Class.
3. Recommission Walker-Class.
4. Retire Walker-Class.
5. Recommission Farragut-Class.
6. Retire Farragut-Class.
7. Recommission Radiant-Class.
8. Retire Radiant-Class.
9. Recommission Constellation-Class.
10. Retire Constellation-Class.
11. Recommission Loknar-Class.
12. Retire Loknar-Class.
13. Recommission Springfield-Class.
14. Retire Springfield-Class.
15. Recommission Akira-Class.
16. Retire Akira-Class.
17. Recommission Norway-Class.
18. Retire Norway-Class.
19. Recommission Sagan-Class.
20. Retire Sagan-Class.
21. Back.
22. Goodbye.

## Option 1 of 22: Recommission Poseidon-Class.

Button text key: `STH_naval_museum.1004.a`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_mmv_poseidon"* is set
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
  - `y_poseidon_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_mmv_poseidon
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
        y_poseidon_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_mmv_poseidon"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_mmv_poseidon"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

## Option 2 of 22: Retire Poseidon-Class.

Button text key: `STH_naval_museum.1004.b`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_mmv_poseidon"* is set

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_mmv_poseidon"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_mmv_poseidon"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

### Flags set

`drydock_fed_mmv_poseidon`

## Option 3 of 22: Recommission Walker-Class.

Button text key: `STH_naval_museum.1004.c`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_mmv_walker"* is set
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
  - `y_walker_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_mmv_walker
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
        y_walker_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Advanced Prototype**
- **Not:** Country flag *"temp_drydock_fed_mmv_walker"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_mmv_walker"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

## Option 4 of 22: Retire Walker-Class.

Button text key: `STH_naval_museum.1004.d`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_mmv_walker"* is set

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Advanced Prototype**
- **Not:** Country flag *"temp_drydock_fed_mmv_walker"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_mmv_walker"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

### Flags set

`drydock_fed_mmv_walker`

## Option 5 of 22: Recommission Farragut-Class.

Button text key: `STH_naval_museum.1004.far`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_mmv_farragut"* is set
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
  - `y_farragut_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_mmv_farragut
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
        y_farragut_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **A Quality of Mercy**
- **Not:** Country flag *"temp_drydock_fed_mmv_farragut"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_mmv_farragut"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

## Option 6 of 22: Retire Farragut-Class.

Button text key: `STH_naval_museum.1004.far2`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_mmv_farragut"* is set

### Shows if

The option is only shown if:

- Has researched **A Quality of Mercy**
- **Not:** Country flag *"temp_drydock_fed_mmv_farragut"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_mmv_farragut"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

### Flags set

`drydock_fed_mmv_farragut`

## Option 7 of 22: Recommission Radiant-Class.

Button text key: `STH_naval_museum.1004.m`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_mmv_radiant"* is set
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
  - `y_radiant_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_mmv_radiant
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
        y_radiant_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Second Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_mmv_radiant"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_mmv_radiant"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

## Option 8 of 22: Retire Radiant-Class.

Button text key: `STH_naval_museum.1004.n`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_mmv_radiant"* is set

### Shows if

The option is only shown if:

- Has researched **Second Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_mmv_radiant"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_mmv_radiant"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

### Flags set

`drydock_fed_mmv_radiant`

## Option 9 of 22: Recommission Constellation-Class.

Button text key: `STH_naval_museum.1004.e`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_mmv_constellation"* is set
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
  - `y_constellation_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_mmv_constellation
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
        y_constellation_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_mmv_constellation"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_mmv_constellation"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

## Option 10 of 22: Retire Constellation-Class.

Button text key: `STH_naval_museum.1004.f`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_mmv_constellation"* is set

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_mmv_constellation"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_mmv_constellation"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

### Flags set

`drydock_fed_mmv_constellation`

## Option 11 of 22: Recommission Loknar-Class.

Button text key: `STH_naval_museum.1004.k`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_mmv_loknar"* is set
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
  - `y_loknar_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_mmv_loknar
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
        y_loknar_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Loknar Class Multi-Mission Vessel**
- **Not:** Country flag *"temp_drydock_fed_mmv_loknar"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_mmv_loknar"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

## Option 12 of 22: Retire Loknar-Class.

Button text key: `STH_naval_museum.1004.l`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_mmv_loknar"* is set

### Shows if

The option is only shown if:

- Has researched **Loknar Class Multi-Mission Vessel**
- **Not:** Country flag *"temp_drydock_fed_mmv_loknar"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_mmv_loknar"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

### Flags set

`drydock_fed_mmv_loknar`

## Option 13 of 22: Recommission Springfield-Class.

Button text key: `STH_naval_museum.1005.e`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_mmv_springfield"* is set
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
  - `y_springfield_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_mmv_springfield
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
        y_springfield_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Galaxy Project Design Principles**
- **Not:** Country flag *"temp_drydock_fed_mmv_springfield"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_mmv_springfield"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

## Option 14 of 22: Retire Springfield-Class.

Button text key: `STH_naval_museum.1005.f`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_mmv_springfield"* is set

### Shows if

The option is only shown if:

- Has researched **Galaxy Project Design Principles**
- **Not:** Country flag *"temp_drydock_fed_mmv_springfield"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_mmv_springfield"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

### Flags set

`drydock_fed_mmv_springfield`

## Option 15 of 22: Recommission Akira-Class.

Button text key: `STH_naval_museum.1004.i`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_mmv_akira"* is set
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
  - `y_akira_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_mmv_akira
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
        y_akira_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Fourth Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_mmv_akira"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_mmv_akira"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

## Option 16 of 22: Retire Akira-Class.

Button text key: `STH_naval_museum.1004.j`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_mmv_akira"* is set

### Shows if

The option is only shown if:

- Has researched **Fourth Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_mmv_akira"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_mmv_akira"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

### Flags set

`drydock_fed_mmv_akira`

## Option 17 of 22: Recommission Norway-Class.

Button text key: `STH_naval_museum.1004.nor1`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_mmv_norway"* is set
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
  - `y_norway_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_mmv_norway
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
        y_norway_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Fourth Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_mmv_norway"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_mmv_norway"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

## Option 18 of 22: Retire Norway-Class.

Button text key: `STH_naval_museum.1004.nor2`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_mmv_norway"* is set

### Shows if

The option is only shown if:

- Has researched **Fourth Generation Starship Technologies**
- **Not:** Country flag *"temp_drydock_fed_mmv_norway"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_mmv_norway"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

### Flags set

`drydock_fed_mmv_norway`

## Option 19 of 22: Recommission Sagan-Class.

Button text key: `STH_naval_museum.1004.sag1`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_mmv_sagan"* is set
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
  - `y_sagan_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_mmv_sagan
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
        y_sagan_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **The Light in the Darkness**
- **Not:** Country flag *"temp_drydock_fed_mmv_sagan"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_mmv_sagan"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

## Option 20 of 22: Retire Sagan-Class.

Button text key: `STH_naval_museum.1004.sag2`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_mmv_sagan"* is set

### Shows if

The option is only shown if:

- Has researched **The Light in the Darkness**
- **Not:** Country flag *"temp_drydock_fed_mmv_sagan"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_mmv_norway"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

### Flags set

`drydock_fed_mmv_norway`

## Option 21 of 22: Back.

Button text key: `STH_naval_museum.1004.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 22 of 22: Goodbye.

Button text key: `STH_naval_museum.1004.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (3)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 8 "Show Multi-Mission Vessels."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`) - via option 1 "Recommission Poseidon-Class.", option 2 "Retire Poseidon-Class.", option 3 "Recommission Walker-Class.", option 4 "Retire Walker-Class.", option 5 "Recommission Farragut-Class.", option 6 "Retire Farragut-Class.", option 7 "Recommission Radiant-Class.", option 8 "Retire Radiant-Class.", option 9 "Recommission Constellation-Class.", option 10 "Retire Constellation-Class.", option 11 "Recommission Loknar-Class.", option 12 "Retire Loknar-Class.", option 15 "Recommission Akira-Class.", option 16 "Retire Akira-Class.", option 17 "Recommission Norway-Class.", option 18 "Retire Norway-Class.", option 19 "Recommission Sagan-Class.", option 20 "Retire Sagan-Class."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`) - via option 13 "Recommission Nebula-Class.", option 14 "Retire Nebula-Class."

## Triggers (3)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 21
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`) - from option 13, option 14
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10, option 11, option 12, option 15, option 16, option 17, option 18, option 19, option 20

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
- depth 10: [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`) <- **this event**

## Flags set by this event

`drydock_fed_mmv_akira`, `drydock_fed_mmv_constellation`, `drydock_fed_mmv_farragut`, `drydock_fed_mmv_loknar`, `drydock_fed_mmv_norway`, `drydock_fed_mmv_poseidon`, `drydock_fed_mmv_radiant`, `drydock_fed_mmv_springfield`, `drydock_fed_mmv_walker`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
