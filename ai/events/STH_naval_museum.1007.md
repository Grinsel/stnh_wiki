# Starfleet Historical Society

- **Type:** Event
- **ID:** `STH_naval_museum.1007`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1007](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1007)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Starfleet Historical Society (text key `STH_naval_museum.1007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

Space: the final frontier. In the fine Star Fleet tradition the Exploration Cruiser is meant to explore strange new worlds, to seek out new life and new civilizations, to boldly go where no one has gone before. Please select the Exploration Cruiser class you wish to Commission.

Obsolete ship classes will automatically be retired into the museum, they will still be designable for 5 years after being retired. Once they have been fully retired, we can recommission old ship classes again, consuming one slot of the Recommissioned Ship Classes Roster. Recommissioning old ship classes requires a huge amount of personnel to maintain production, resulting in a 5 year cooldown period before we are able to retire this class again.

Slots: \[root.GetMuseumNumber\]/\[root.GetMuseumMax\]

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*

## Options (10)

1. Recommission Federation-Class.
2. Retire Federation-Class.
3. Recommission Ambassador-Class.
4. Retire Ambassador-Class.
5. Recommission Galaxy-Class.
6. Retire Galaxy-Class.
7. Recommission Ross-Class.
8. Retire Ross-Class.
9. Back.
10. Goodbye.

## Option 1 of 10: Recommission Federation-Class.

Button text key: `STH_naval_museum.1001.k`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_exploration_cruiser_federation"* is set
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
  - `y_federation_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_exploration_cruiser_federation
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
        y_federation_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Constitution & Federation Class Heavy Cruisers**
- **Not:** Country flag *"temp_drydock_fed_exploration_cruiser_federation"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_exploration_cruiser_federation"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1007](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`)

## Option 2 of 10: Retire Federation-Class.

Button text key: `STH_naval_museum.1001.l`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_exploration_cruiser_federation"* is set

### Shows if

The option is only shown if:

- Has researched **Constitution & Federation Class Heavy Cruisers**
- **Not:** Country flag *"temp_drydock_fed_exploration_cruiser_federation"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_exploration_cruiser_federation"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1007](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`)

### Flags set

`drydock_fed_exploration_cruiser_federation`

## Option 3 of 10: Recommission Ambassador-Class.

Button text key: `STH_naval_museum.1007.a`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_exploration_cruiser_ambassador"* is set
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
  - `y_ambassador_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_exploration_cruiser_ambassador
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
        y_ambassador_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_exploration_cruiser_ambassador"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_exploration_cruiser_ambassador"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1007](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`)

## Option 4 of 10: Retire Ambassador-Class.

Button text key: `STH_naval_museum.1007.b`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_exploration_cruiser_ambassador"* is set

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_exploration_cruiser_ambassador"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_exploration_cruiser_ambassador"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1007](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`)

### Flags set

`drydock_fed_exploration_cruiser_ambassador`

## Option 5 of 10: Recommission Galaxy-Class.

Button text key: `STH_naval_museum.1007.c`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_exploration_cruiser_galaxy"* is set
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
  - `y_galaxy_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_exploration_cruiser_galaxy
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
        y_galaxy_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_exploration_cruiser_galaxy"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_exploration_cruiser_galaxy"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1007](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`)

## Option 6 of 10: Retire Galaxy-Class.

Button text key: `STH_naval_museum.1007.d`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_exploration_cruiser_galaxy"* is set

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**
- **Not:** Country flag *"temp_drydock_fed_exploration_cruiser_galaxy"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_exploration_cruiser_galaxy"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1007](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`)

### Flags set

`drydock_fed_exploration_cruiser_galaxy`

## Option 7 of 10: Recommission Ross-Class.

Button text key: `STH_naval_museum.1007.rossa`

### Requires

The option can only be picked if:

- Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_fed_exploration_cruiser_ross"* is set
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
  - `y_ross_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_fed_exploration_cruiser_ross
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
        y_ross_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Future-Tech Starship Design**
- **Not:** Country flag *"temp_drydock_fed_exploration_cruiser_ross"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_fed_exploration_cruiser_ross"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1007](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`)

## Option 8 of 10: Retire Ross-Class.

Button text key: `STH_naval_museum.1007.rossb`

### Requires

The option can only be picked if:

- Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_fed_exploration_cruiser_ross"* is set

### Shows if

The option is only shown if:

- Has researched **Future-Tech Starship Design**
- **Not:** Country flag *"temp_drydock_fed_exploration_cruiser_ross"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_fed_exploration_cruiser_ross"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1007](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`)

### Flags set

`drydock_fed_exploration_cruiser_ross`

## Option 9 of 10: Back.

Button text key: `STH_naval_museum.1007.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 10 of 10: Goodbye.

Button text key: `STH_naval_museum.1007.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 11 "Show Exploration Cruisers."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`) - via option 1 "Recommission Federation-Class.", option 2 "Retire Federation-Class.", option 3 "Recommission Ambassador-Class.", option 4 "Retire Ambassador-Class.", option 5 "Recommission Galaxy-Class.", option 6 "Retire Galaxy-Class.", option 7 "Recommission Ross-Class.", option 8 "Retire Ross-Class."

## Triggers (2)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 9
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8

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
- depth 10: [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`) <- **this event**

## Flags set by this event

`drydock_fed_exploration_cruiser_ambassador`, `drydock_fed_exploration_cruiser_federation`, `drydock_fed_exploration_cruiser_galaxy`, `drydock_fed_exploration_cruiser_ross`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
