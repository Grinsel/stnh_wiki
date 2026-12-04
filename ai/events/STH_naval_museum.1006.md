# Starfleet Historical Society

- **Type:** Event
- **ID:** `STH_naval_museum.1006`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1006](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Starfleet Historical Society (text key `STH_naval_museum.1006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

Advanced Cruisers are more capable and more streamlined than a normal Heavy Cruiser. This design is reliable and versatile, and is still in active service alongside much newer ships. Please select the Advanced Cruiser class you wish to Recommission.

Obsolete ship classes will automatically be retired into the museum, they will still be designable for 5 years after being retired. Once they have been fully retired, we can recommission old ship classes again, consuming one slot of the Recommissioned Ship Classes Roster. Recommissioning old ship classes requires a huge amount of personnel to maintain production, resulting in a 5 year cooldown period before we are able to retire this class again.

Slots: \[root.GetMuseumNumber\]/\[root.GetMuseumMax\]

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*

## Options (12)

1. Recommission Crossfield-Class.
2. Retire Crossfield-Class.
3. Recommission Excelsior-Class.
4. Retire Excelsior-Class.
5. Recommission Obena-Class.
6. Retire Obena-Class.
7. Recommission Duderstadt-Class.
8. Retire Duderstadt-Class.
9. Recommission Vesta-Class.
10. Retire Vesta-Class.
11. Back.
12. Goodbye.

## Option 1 of 12: Recommission Crossfield-Class.

Button text key: `STH_naval_museum.1006.a`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_advanced_cruiser_crossfield"* is set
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
  - `y_crossfield_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_advanced_cruiser_crossfield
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
        y_crossfield_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Advanced Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_advanced_cruiser_crossfield"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_advanced_cruiser_crossfield"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1006](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`)

## Option 2 of 12: Retire Crossfield-Class.

Button text key: `STH_naval_museum.1006.b`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_advanced_cruiser_crossfield"* is set

### Shows if

The option is only shown if:

- Has researched **Advanced Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_advanced_cruiser_crossfield"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_advanced_cruiser_crossfield"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1006](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`)

### Flags set

`drydock_fed_advanced_cruiser_crossfield`

## Option 3 of 12: Recommission Excelsior-Class.

Button text key: `STH_naval_museum.1006.c`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_advanced_cruiser_excelsior"* is set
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
  - `y_excelsior_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_advanced_cruiser_excelsior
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
        y_excelsior_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **The Grand Experiment**
- **Not:** Country flag *"temp_drydock_fed_advanced_cruiser_excelsior"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_advanced_cruiser_excelsior"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1006](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`)

## Option 4 of 12: Retire Excelsior-Class.

Button text key: `STH_naval_museum.1006.d`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_advanced_cruiser_excelsior"* is set

### Shows if

The option is only shown if:

- Has researched **The Grand Experiment**
- **Not:** Country flag *"temp_drydock_fed_advanced_cruiser_excelsior"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_advanced_cruiser_excelsior"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1006](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`)

### Flags set

`drydock_fed_advanced_cruiser_excelsior`

## Option 5 of 12: Recommission Obena-Class.

Button text key: `STH_naval_museum.1006.oben1`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_advanced_cruiser_obena"* is set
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
  - `y_obena_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_advanced_cruiser_obena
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
        y_obena_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Next Generation Excelsior Project**
- **Not:** Country flag *"temp_drydock_fed_advanced_cruiser_obena"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_advanced_cruiser_obena"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1006](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`)

## Option 6 of 12: Retire Obena-Class.

Button text key: `STH_naval_museum.1006.oben2`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_advanced_cruiser_obena"* is set

### Shows if

The option is only shown if:

- Has researched **Next Generation Excelsior Project**
- **Not:** Country flag *"temp_drydock_fed_advanced_cruiser_obena"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_advanced_cruiser_obena"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1006](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`)

### Flags set

`drydock_fed_advanced_cruiser_obena`

## Option 7 of 12: Recommission Duderstadt-Class.

Button text key: `STH_naval_museum.1006.dud1`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_advanced_cruiser_duderstadt"* is set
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
  - `y_duderstadt_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_advanced_cruiser_duderstadt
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
        y_duderstadt_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Next Generation Excelsior Project**
- **Not:** Country flag *"temp_drydock_fed_advanced_cruiser_duderstadt"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_advanced_cruiser_duderstadt"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1006](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`)

## Option 8 of 12: Retire Duderstadt-Class.

Button text key: `STH_naval_museum.1006.dud2`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_advanced_cruiser_duderstadt"* is set

### Shows if

The option is only shown if:

- Has researched **Next Generation Excelsior Project**
- **Not:** Country flag *"temp_drydock_fed_advanced_cruiser_duderstadt"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_advanced_cruiser_duderstadt"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1006](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`)

### Flags set

`drydock_fed_advanced_cruiser_duderstadt`

## Option 9 of 12: Recommission Vesta-Class.

Button text key: `STH_naval_museum.1006.e`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_advanced_cruiser_vesta"* is set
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
  - `y_vesta_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_advanced_cruiser_vesta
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
        y_vesta_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Future-Tech Overhaul**
- **Not:** Country flag *"temp_drydock_fed_advanced_cruiser_vesta"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_advanced_cruiser_vesta"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1006](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`)

## Option 10 of 12: Retire Vesta-Class.

Button text key: `STH_naval_museum.1006.f`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_advanced_cruiser_vesta"* is set

### Shows if

The option is only shown if:

- Has researched **Future-Tech Overhaul**
- **Not:** Country flag *"temp_drydock_fed_advanced_cruiser_vesta"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_advanced_cruiser_vesta"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1006](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`)

### Flags set

`drydock_fed_advanced_cruiser_vesta`

## Option 11 of 12: Back.

Button text key: `STH_naval_museum.1006.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 12 of 12: Goodbye.

Button text key: `STH_naval_museum.1006.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 10 "Show Advanced Cruisers."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`) - via option 1 "Recommission Crossfield-Class.", option 2 "Retire Crossfield-Class.", option 3 "Recommission Excelsior-Class.", option 4 "Retire Excelsior-Class.", option 5 "Recommission Obena-Class.", option 6 "Retire Obena-Class.", option 7 "Recommission Duderstadt-Class.", option 8 "Retire Duderstadt-Class.", option 9 "Recommission Vesta-Class.", option 10 "Retire Vesta-Class."

## Triggers (2)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 11
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10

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
- depth 10: [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`) <- **this event**

## Flags set by this event

`drydock_fed_advanced_cruiser_crossfield`, `drydock_fed_advanced_cruiser_duderstadt`, `drydock_fed_advanced_cruiser_excelsior`, `drydock_fed_advanced_cruiser_obena`, `drydock_fed_advanced_cruiser_vesta`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
