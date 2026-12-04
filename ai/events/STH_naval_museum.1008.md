# Starfleet Historical Society

- **Type:** Event
- **ID:** `STH_naval_museum.1008`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1008](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1008)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Starfleet Historical Society (text key `STH_naval_museum.1008.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

The Heavy Escort whose primary purpose is to accompany and protect other vessels. They are ideal for small tactical formations and cavalry raids into enemy territories - 'Cannon to right of them, Cannon to left of them, Cannon in front of them Volley'd and thunder'd; Storm'd at with shot and shell, Boldly they rode and well, Into the jaws of Death, Into the mouth of Hell Rode the six hundred.' An old Earth poem. The Heavy Escort function is similar to Light Cruisers, however, they are much more advanced and versatile starships. Relatively overpowered for their size, small yet sturdy are like angry hornets, which can take down much larger but less maneuverable starships. Please select the Heavy Escort class you wish to Commission.

Obsolete ship classes will automatically be retired into the museum, they will still be designable for 5 years after being retired. Once they have been fully retired, we can recommission old ship classes again, consuming one slot of the Recommissioned Ship Classes Roster. Recommissioning old ship classes requires a huge amount of personnel to maintain production, resulting in a 5 year cooldown period before we are able to retire this class again.

Slots: \[root.GetMuseumNumber\]/\[root.GetMuseumMax\]

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*

## Options (12)

1. Recommission Modin-Class.
2. Retire Modin-Class.
3. Recommission Nimrod-Class.
4. Retire Nimod-Class.
5. Recommission Defiant-Class.
6. Retire Defiant-Class.
7. Recommission Prometheus-Class.
8. Retire Prometheus-Class.
9. Recommission Texas-Class.
10. Retire Texas-Class.
11. Back.
12. Goodbye.

## Option 1 of 12: Recommission Modin-Class.

Button text key: `STH_naval_museum.1008.i`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_stealth_escort_modin"* is set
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
  - `y_nimrod_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_stealth_escort_modin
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
        y_nimrod_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Uraei Network**
- **Not:** Country flag *"temp_drydock_fed_stealth_escort_modin"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_stealth_escort_modin"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1008](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`)

## Option 2 of 12: Retire Modin-Class.

Button text key: `STH_naval_museum.1008.j`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_stealth_escort_modin"* is set

### Shows if

The option is only shown if:

- Has researched **Uraei Network**
- **Not:** Country flag *"temp_drydock_fed_stealth_escort_modin"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_stealth_escort_modin"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1008](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`)

### Flags set

`drydock_fed_stealth_escort_modin`

## Option 3 of 12: Recommission Nimrod-Class.

Button text key: `STH_naval_museum.1008.e`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_stealth_escort_nimrod"* is set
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
  - `y_nimrod_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_stealth_escort_nimrod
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
        y_nimrod_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Section 31 Heavy Escort**
- **Not:** Country flag *"temp_drydock_fed_stealth_escort_nimrod"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_stealth_escort_nimrod"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1008](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`)

## Option 4 of 12: Retire Nimod-Class.

Button text key: `STH_naval_museum.1008.f`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_stealth_escort_nimrod"* is set

### Shows if

The option is only shown if:

- Has researched **Section 31 Heavy Escort**
- **Not:** Country flag *"temp_drydock_fed_stealth_escort_nimrod"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_stealth_escort_nimrod"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1008](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`)

### Flags set

`drydock_fed_stealth_escort_nimrod`

## Option 5 of 12: Recommission Defiant-Class.

Button text key: `STH_naval_museum.1008.a`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_heavy_escort_defiant"* is set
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
  - `y_defiant_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_heavy_escort_defiant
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
        y_defiant_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Heavy Escort Blueprints**
- **Not:** Country flag *"temp_drydock_fed_heavy_escort_defiant"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_heavy_escort_defiant"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1008](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`)

## Option 6 of 12: Retire Defiant-Class.

Button text key: `STH_naval_museum.1008.b`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_heavy_escort_defiant"* is set

### Shows if

The option is only shown if:

- Has researched **Heavy Escort Blueprints**
- **Not:** Country flag *"temp_drydock_fed_heavy_escort_defiant"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_heavy_escort_defiant"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1008](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`)

### Flags set

`drydock_fed_heavy_escort_defiant`

## Option 7 of 12: Recommission Prometheus-Class.

Button text key: `STH_naval_museum.1008.c`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_heavy_escort_prometheus"* is set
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
  - `y_prometheus_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_heavy_escort_prometheus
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
        y_prometheus_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Future-Tech Overhaul**
- **Not:** Country flag *"temp_drydock_fed_heavy_escort_prometheus"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_heavy_escort_prometheus"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1008](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`)

## Option 8 of 12: Retire Prometheus-Class.

Button text key: `STH_naval_museum.1008.d`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_heavy_escort_prometheus"* is set

### Shows if

The option is only shown if:

- Has researched **Future-Tech Overhaul**
- **Not:** Country flag *"temp_drydock_fed_heavy_escort_prometheus"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_heavy_escort_prometheus"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1008](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`)

### Flags set

`drydock_fed_heavy_escort_prometheus`

## Option 9 of 12: Recommission Texas-Class.

Button text key: `STH_naval_museum.1008.g`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_heavy_escort_texas"* is set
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
  - `y_texas_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_heavy_escort_texas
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
        y_texas_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Section 31 Heavy Escort**
- **Not:** Country flag *"temp_drydock_fed_heavy_escort_texas"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_heavy_escort_texas"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1008](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`)

## Option 10 of 12: Retire Texas-Class.

Button text key: `STH_naval_museum.1008.h`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_heavy_escort_texas"* is set

### Shows if

The option is only shown if:

- Has researched **Section 31 Heavy Escort**
- **Not:** Country flag *"temp_drydock_fed_heavy_escort_texas"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_heavy_escort_texas"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1008](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`)

### Flags set

`drydock_fed_heavy_escort_texas`

## Option 11 of 12: Back.

Button text key: `STH_naval_museum.1008.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 12 of 12: Goodbye.

Button text key: `STH_naval_museum.1008.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 12 "Show Heavy Escorts."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`) - via option 1 "Recommission Modin-Class.", option 2 "Retire Modin-Class.", option 3 "Recommission Nimrod-Class.", option 4 "Retire Nimod-Class.", option 5 "Recommission Defiant-Class.", option 6 "Retire Defiant-Class.", option 7 "Recommission Prometheus-Class.", option 8 "Retire Prometheus-Class.", option 9 "Recommission Texas-Class.", option 10 "Retire Texas-Class."

## Triggers (2)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 11
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10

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
- depth 10: [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`) <- **this event**

## Flags set by this event

`drydock_fed_heavy_escort_defiant`, `drydock_fed_heavy_escort_prometheus`, `drydock_fed_heavy_escort_texas`, `drydock_fed_stealth_escort_modin`, `drydock_fed_stealth_escort_nimrod`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
