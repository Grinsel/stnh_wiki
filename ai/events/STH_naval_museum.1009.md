# Starfleet Historical Society

- **Type:** Event
- **ID:** `STH_naval_museum.1009`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1009](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1009)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Starfleet Historical Society (text key `STH_naval_museum.1009.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

The Troop Carrier's primary purpose is to ensure that marines, precious cargo and other valuable items make it to their destination. The Transports function is similar to Light Cruisers, but with heavier shielding and hulls, but fewer weapons. Please select the Carrier class you wish to Commission.

Obsolete ship classes will automatically be retired into the museum, they will still be designable for 5 years after being retired. Once they have been fully retired, we can recommission old ship classes again, consuming one slot of the Recommissioned Ship Classes Roster. Recommissioning old ship classes requires a huge amount of personnel to maintain production, resulting in a 5 year cooldown period before we are able to retire this class again.

Slots: \[root.GetMuseumNumber\]/\[root.GetMuseumMax\]

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*

## Options (16)

1. Recommission Sarajevo-Class.
2. Retire Sarajevo-Class.
3. Recommission Minuteman-Class.
4. Retire Minuteman-Class.
5. Recommission Engle-Class.
6. Retire Engle-Class.
7. Recommission Ptolemy-Class.
8. Retire Ptolemy-Class.
9. Recommission Sydney-Class.
10. Retire Sydney-Class.
11. Recommission Iwo JIma-Class.
12. Retire Iwo Jima-Class.
13. Recommission Achilles-Class.
14. Retire Achilles-Class.
15. Back.
16. Goodbye.

## Option 1 of 16: Recommission Sarajevo-Class.

Button text key: `STH_naval_museum.1009.a`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_carrier_sarajevo"* is set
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
  - `y_sarajevo_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_carrier_sarajevo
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
        y_sarajevo_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Shuttlepod**
- **Not:** Country flag *"temp_drydock_fed_carrier_sarajevo"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_carrier_sarajevo"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

## Option 2 of 16: Retire Sarajevo-Class.

Button text key: `STH_naval_museum.1009.b`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_carrier_sarajevo"* is set

### Shows if

The option is only shown if:

- Has researched **Shuttlepod**
- **Not:** Country flag *"temp_drydock_fed_carrier_sarajevo"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_carrier_sarajevo"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

### Flags set

`drydock_fed_carrier_sarajevo`

## Option 3 of 16: Recommission Minuteman-Class.

Button text key: `STH_naval_museum.1009.min`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_carrier_minuteman"* is set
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
  - `y_minuteman_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_carrier_minuteman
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
        y_minuteman_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Light Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_carrier_minuteman"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_carrier_minuteman"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

## Option 4 of 16: Retire Minuteman-Class.

Button text key: `STH_naval_museum.1009.min2`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_carrier_minuteman"* is set

### Shows if

The option is only shown if:

- Has researched **Light Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_carrier_minuteman"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_carrier_minuteman"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

### Flags set

`drydock_fed_carrier_minuteman`

## Option 5 of 16: Recommission Engle-Class.

Button text key: `STH_naval_museum.1002.e`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_carrier_engle"* is set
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
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_carrier_engle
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
- **Not:** Country flag *"temp_drydock_fed_carrier_engle"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_carrier_engle"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

## Option 6 of 16: Retire Engle-Class.

Button text key: `STH_naval_museum.1002.f`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_carrier_engle"* is set

### Shows if

The option is only shown if:

- Has researched **Heavy Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_carrier_engle"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_carrier_engle"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

### Flags set

`drydock_fed_carrier_engle`

## Option 7 of 16: Recommission Ptolemy-Class.

Button text key: `STH_naval_museum.1009.c`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_carrier_ptolomy"* is set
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
  - `y_ptolomy_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_carrier_ptolomy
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
        y_ptolomy_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Ares Project**
- **Not:** Country flag *"temp_drydock_fed_carrier_ptolomy"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_carrier_ptolomy"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

## Option 8 of 16: Retire Ptolemy-Class.

Button text key: `STH_naval_museum.1009.d`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_carrier_ptolomy"* is set

### Shows if

The option is only shown if:

- Has researched **Ares Project**
- **Not:** Country flag *"temp_drydock_fed_carrier_ptolomy"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_carrier_ptolomy"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

### Flags set

`drydock_fed_carrier_ptolomy`

## Option 9 of 16: Recommission Sydney-Class.

Button text key: `STH_naval_museum.1009.e`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_carrier_sydney"* is set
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
  - `y_sydney_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_carrier_sydney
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
        y_sydney_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_carrier_sydney"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_carrier_sydney"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

## Option 10 of 16: Retire Sydney-Class.

Button text key: `STH_naval_museum.1009.f`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_carrier_sydney"* is set

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_carrier_sydney"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_carrier_sydney"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

### Flags set

`drydock_fed_carrier_sydney`

## Option 11 of 16: Recommission Iwo JIma-Class.

Button text key: `STH_naval_museum.1009.iwo`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_carrier_iwo_jima"* is set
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
  - `y_iwojima_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_carrier_iwo_jima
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
        y_iwojima_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Streamlined Hull Design**
- **Not:** Country flag *"temp_drydock_fed_carrier_iwo_jima"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_carrier_iwo_jima"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

## Option 12 of 16: Retire Iwo Jima-Class.

Button text key: `STH_naval_museum.1009.iwo2`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_carrier_iwo_jima"* is set

### Shows if

The option is only shown if:

- Has researched **Streamlined Hull Design**
- **Not:** Country flag *"temp_drydock_fed_carrier_iwo_jima"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_carrier_iwo_jima"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

### Flags set

`drydock_fed_carrier_iwo_jima`

## Option 13 of 16: Recommission Achilles-Class.

Button text key: `STH_naval_museum.1009.g`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_heavy_cruiser_achilles"* is set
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
  - `y_achilles_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_heavy_cruiser_achilles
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
        y_achilles_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Achilles Class Blueprints**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_achilles"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_heavy_cruiser_achilles"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

## Option 14 of 16: Retire Achilles-Class.

Button text key: `STH_naval_museum.1009.h`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_heavy_cruiser_achilles"* is set

### Shows if

The option is only shown if:

- Has researched **Achilles Class Blueprints**
- **Not:** Country flag *"temp_drydock_fed_heavy_cruiser_achilles"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_heavy_cruiser_achilles"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

### Flags set

`drydock_fed_heavy_cruiser_achilles`

## Option 15 of 16: Back.

Button text key: `STH_naval_museum.1008.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 16 of 16: Goodbye.

Button text key: `STH_naval_museum.1008.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 14 "Show Troop Transports."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`) - via option 1 "Recommission Sarajevo-Class.", option 2 "Retire Sarajevo-Class.", option 3 "Recommission Minuteman-Class.", option 4 "Retire Minuteman-Class.", option 5 "Recommission Engle-Class.", option 6 "Retire Engle-Class.", option 7 "Recommission Ptolemy-Class.", option 8 "Retire Ptolemy-Class.", option 9 "Recommission Sydney-Class.", option 10 "Retire Sydney-Class.", option 11 "Recommission Iwo JIma-Class.", option 12 "Retire Iwo Jima-Class.", option 13 "Recommission Achilles-Class.", option 14 "Retire Achilles-Class."

## Triggers (2)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 15
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10, option 11, option 12, option 13, option 14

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
- depth 10: [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`) <- **this event**

## Flags set by this event

`drydock_fed_carrier_engle`, `drydock_fed_carrier_iwo_jima`, `drydock_fed_carrier_minuteman`, `drydock_fed_carrier_ptolomy`, `drydock_fed_carrier_sarajevo`, `drydock_fed_carrier_sydney`, `drydock_fed_heavy_cruiser_achilles`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
