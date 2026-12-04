# wo' noH 'angweD

- **Type:** Event
- **ID:** `STH_naval_museum.1105`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1105](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** wo' noH 'angweD (text key `STH_naval_museum.1105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_museum_room` ([image](https://www.stnewhorizons.org/pictures/klingon_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

...

Slots: \[root.GetMuseumNumber\]/\[root.GetMuseumMax\]

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"naval_museum_country"*
  - **The leader:**
    - Remember this as target *"naval_museum_administrator"*

## Options (8)

1. Recommission roj par-Class.
2. Retire roj par-Class.
3. Recommission K'Vek-Class.
4. Retire K'Vek-Class.
5. Recommission Negh'Var-Class.
6. Retire Negh'Var-Class.
7. Back.
8. Goodbye.

## Option 1 of 8: Recommission roj par-Class.

Button text key: `STH_naval_museum.1105.a`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_kdf_warship_roj"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_roj_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_kdf_warship_roj
    OR = {
        AND = {
            has_technology = tech_klingon_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_klingon_society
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
        y_roj_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **Warship Blueprints**
- **Not:** Country flag *"temp_drydock_kdf_warship_roj"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_kdf_warship_roj"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1105](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md) (`STH_naval_museum.1105`)

## Option 2 of 8: Retire roj par-Class.

Button text key: `STH_naval_museum.1105.b`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_kdf_warship_roj"* is set

### Shows if

The option is only shown if:

- Has researched **Warship Blueprints**
- **Not:** Country flag *"temp_drydock_kdf_warship_roj"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_kdf_warship_roj"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1105](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md) (`STH_naval_museum.1105`)

### Flags set

`drydock_kdf_warship_roj`

## Option 3 of 8: Recommission K'Vek-Class.

Button text key: `STH_naval_museum.1105.c`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_kdf_warship_kvek"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_ktinga_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_kdf_warship_kvek
    OR = {
        AND = {
            has_technology = tech_klingon_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_klingon_society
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
        y_ktinga_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **The Vor'Cha Project**
- **Not:** Country flag *"temp_drydock_kdf_warship_kvek"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_kdf_warship_kvek"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1105](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md) (`STH_naval_museum.1105`)

## Option 4 of 8: Retire K'Vek-Class.

Button text key: `STH_naval_museum.1105.d`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_kdf_warship_kvek"* is set

### Shows if

The option is only shown if:

- Has researched **The Vor'Cha Project**
- **Not:** Country flag *"temp_drydock_kdf_warship_kvek"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_kdf_warship_kvek"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1105](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md) (`STH_naval_museum.1105`)

### Flags set

`drydock_kdf_warship_kvek`

## Option 5 of 8: Recommission Negh'Var-Class.

Button text key: `STH_naval_museum.1105.e`

### Requires

The option can only be picked if:

- Success Text: Recommissioning this ship will consume one slot of the Recommissioned Ship Class Roster.Country flag *"drydock_kdf_warship_neghvar"* is set
- **Any one of:**
  - **All of:**
    - Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
  - **All of:**
    - **Not:** Has researched **Klingon Warriors Lore Tellers**
    - **None of the following:**
      - Set variable *"recomissioned_ships"* = \[object Object\]
- **None of the following:**
  - Country flag *"5"* is set
  - `y_neghvar_museum_cooldown = true`

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip = {
    success_text = STH_naval_museum.x.tooltip
    fail_text = STH_naval_museum.x.failtooltip
    has_country_flag = drydock_kdf_warship_neghvar
    OR = {
        AND = {
            has_technology = tech_klingon_society
            NOT = {
                check_variable = {
                    which = recomissioned_ships
                    value > 8
                }
            }
        }
        AND = {
            NOT = {
                has_technology = tech_klingon_society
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
        y_neghvar_museum_cooldown = true
    }
}
```

### Shows if

The option is only shown if:

- Has researched **The Negh'Var Project**
- **Not:** Country flag *"temp_drydock_kdf_warship_neghvar"* is set

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Remove country flag *"drydock_kdf_warship_neghvar"*
  - Set variable *"recomissioned_ships"* = 1
  - Set country flag *"5"* (1800 days)
  - Trigger event [STH_naval_museum.1105](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md) (`STH_naval_museum.1105`)

## Option 6 of 8: Retire Negh'Var-Class.

Button text key: `STH_naval_museum.1105.f`

### Requires

The option can only be picked if:

- Success Text: Retiring this ship will free up one slot of the Recommissioned Ship Class Roster.**Not:** Country flag *"drydock_kdf_warship_neghvar"* is set

### Shows if

The option is only shown if:

- Has researched **The Negh'Var Project**
- **Not:** Country flag *"temp_drydock_kdf_battlecruiser_norgh"* is set

### Effects

- Custom Gui: STH Red Option
- ***Behind the scenes:***
  - Set country flag *"drydock_kdf_warship_neghvar"*
  - Set variable *"recomissioned_ships"* = -1
  - Trigger event [STH_naval_museum.1105](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md) (`STH_naval_museum.1105`)

### Flags set

`drydock_kdf_warship_neghvar`

## Option 7 of 8: Back.

Button text key: `STH_naval_museum.1105.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1100](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`)

## Option 8 of 8: Goodbye.

Button text key: `STH_naval_museum.1105.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md) (`STH_naval_museum.1105`) - via option 1 "Recommission roj par-Class.", option 2 "Retire roj par-Class.", option 3 "Recommission K'Vek-Class.", option 4 "Retire K'Vek-Class.", option 5 "Recommission Negh'Var-Class.", option 6 "Retire Negh'Var-Class."
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`) - via option 3 "Show Warships."

## Triggers (2)

Events this event fires:

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`) - from option 7
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md) (`STH_naval_museum.1105`) - from option 1, option 2, option 3, option 4, option 5, option 6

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
- depth 9: [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`)
- depth 10: [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md) (`STH_naval_museum.1105`) <- **this event**

## Flags set by this event

`drydock_kdf_warship_kvek`, `drydock_kdf_warship_neghvar`, `drydock_kdf_warship_roj`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
