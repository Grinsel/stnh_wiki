# Starfleet Historical Society

- **Type:** Event
- **ID:** `STH_naval_museum.3000`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.3000](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.3000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Starfleet Historical Society (text key `STH_naval_museum.3000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

The Federation member world ships are an example of Federation membership pulling together to combine ideas and designs and these ships combine the best of Starfleet and the member worlds principles.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*

## Options (12)

1. Recommission T'Pol-Class.
2. Retire T'Pol-Class.
3. Recommission Gral-Class.
4. Retire Gral-Class.
5. Recommission Talas-Class.
6. Retire Talas-Class.
7. Recommission Kiri Kin Tha-Class.
8. Retire Kiri Kin Tha-Class.
9. Recommission Declaration-Class.
10. Retire Declaration-Class.
11. Back.
12. Goodbye.

## Option 1 of 12: Recommission T'Pol-Class.

Button text key: `STH_naval_museum.3000.a`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_t_pol"* is set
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
  - `y_tpol_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_t_pol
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
        y_tpol_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Next Generation Starship Technologies**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_t_pol"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`)

## Option 2 of 12: Retire T'Pol-Class.

Button text key: `STH_naval_museum.3000.b`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_t_pol"* is set

### Shows if

The option is only shown if:

- Has researched **T'Pol-Class Vulcan Cruiser**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_t_pol"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`)

### Flags set

`drydock_fed_light_cruiser_t_pol`

## Option 3 of 12: Recommission Gral-Class.

Button text key: `STH_naval_museum.3000.c`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_gral"* is set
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
  - `y_gral_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_gral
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
        y_gral_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Advanced Prototype**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_gral"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`)

## Option 4 of 12: Retire Gral-Class.

Button text key: `STH_naval_museum.3000.d`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_gral"* is set

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Advanced Prototype**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_gral"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`)

### Flags set

`drydock_fed_light_cruiser_gral`

## Option 5 of 12: Recommission Talas-Class.

Button text key: `STH_naval_museum.3000.e`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_light_cruiser_talas"* is set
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
  - `y_talas_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_light_cruiser_talas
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
        y_talas_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Advanced Prototype**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_light_cruiser_talas"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`)

## Option 6 of 12: Retire Talas-Class.

Button text key: `STH_naval_museum.3000.f`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_light_cruiser_talas"* is set

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Advanced Prototype**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_light_cruiser_talas"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`)

### Flags set

`drydock_fed_light_cruiser_talas`

## Option 7 of 12: Recommission Kiri Kin Tha-Class.

Button text key: `STH_naval_museum.3000.g`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_explorer_kiri_kin_tha"* is set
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
  - `y_kiri_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_explorer_kiri_kin_tha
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
        y_kiri_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Kiri Kin Tha Heavy Vulcan Explorer**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_explorer_kiri_kin_tha"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`)

## Option 8 of 12: Retire Kiri Kin Tha-Class.

Button text key: `STH_naval_museum.3000.h`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_explorer_kiri_kin_tha"* is set

### Shows if

The option is only shown if:

- Has researched **Kiri Kin Tha Heavy Vulcan Explorer**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_explorer_kiri_kin_tha"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`)

### Flags set

`drydock_fed_explorer_kiri_kin_tha`

## Option 9 of 12: Recommission Declaration-Class.

Button text key: `STH_naval_museum.3000.i`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_xcv330"* is set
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
  - `y_xcv330_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_xcv330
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
        y_xcv330_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **XCV Tech**

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_xcv330"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.3000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`)

## Option 10 of 12: Retire Declaration-Class.

Button text key: `STH_naval_museum.3000.j`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_xcv330"* is set

### Shows if

The option is only shown if:

- Has researched **XCV Tech**

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_xcv330"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.3000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`)

### Flags set

`drydock_fed_xcv330`

## Option 11 of 12: Back.

Button text key: `STH_naval_museum.1004.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 12 of 12: Goodbye.

Button text key: `STH_naval_museum.1004.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 13 "Show Member World designs."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`) - via option 1 "Recommission T'Pol-Class.", option 2 "Retire T'Pol-Class.", option 3 "Recommission Gral-Class.", option 4 "Retire Gral-Class.", option 5 "Recommission Talas-Class.", option 6 "Retire Talas-Class.", option 7 "Recommission Kiri Kin Tha-Class.", option 8 "Retire Kiri Kin Tha-Class.", option 9 "Recommission Declaration-Class.", option 10 "Retire Declaration-Class."

## Triggers (2)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 11
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10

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
- depth 10: [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`) <- **this event**

## Flags set by this event

`drydock_fed_explorer_kiri_kin_tha`, `drydock_fed_light_cruiser_gral`, `drydock_fed_light_cruiser_t_pol`, `drydock_fed_light_cruiser_talas`, `drydock_fed_xcv330`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
