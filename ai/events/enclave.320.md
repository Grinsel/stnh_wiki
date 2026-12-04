# \[salvager_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.320`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.320](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.320)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** \[salvager_enclave_country.GetName\] (text key `enclave.305.name`)
- **Triggered only:** No (can fire on its own when its trigger conditions are met)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:salvager_enclave_system`
- **Based on event:** [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) (inherits its definition)
- **Picture:** `salvagers_room` ([image](https://www.stnewhorizons.org/pictures/salvagers_room.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Marvelous! When a busted-up ship comes our way, we work hard to restore it back to working life. Right now we have the following types available.

Know that every vessel we reclaim is sold under our Durasteel Guarantee. We're confident these ships will run more smoothly now than back when they were shipyard-fresh!

Just bear in mind: reclamation is a time-consuming process. We cannot provide you an entire squadron without having to restock afterwards, so you may need to check back with us in future.

**Condition** (this text is used if):

- **Not:** Country flag *"salvager_enclave_recently_reclaimed_all"* is set

## Description variant 2 of 2

Well, whenever a busted-up ship comes our way, we work hard to restore it back to working life. Unfortunately it appears our docks are empty at the moment!

Please return later, and we'll see what we can do for you. It usually takes us around... 2 years for a complete set of refurbishments.

**Condition** (this text is used if):

- Country flag *"salvager_enclave_recently_reclaimed_all"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Salvager Enclave Find Reclaimed Corvette Design: **yes**
- **If the following is true:**
  - Has researched **Destroyers**
- **Then do:**
  - Salvager Enclave Find Reclaimed Destroyer Design: **yes**
- **If the following is true:**
  - Has researched **Cruisers**
- **Then do:**
  - Salvager Enclave Find Reclaimed Cruiser Design: **yes**
- **If the following is true:**
  - Has researched **Battleships**
- **Then do:**
  - Salvager Enclave Find Reclaimed Battleship Design: **yes**
- **If the following is true:**
  - Mid Game Years Passed: fewer than 0
- **Then do:**
  - Set variable *"reclaimed_cost_mult_comparable"* = 0.8
  - Set variable *"reclaimed_cost_mult"* = -0.8
- **Otherwise, if:**
  - End Game Years Passed: fewer than 0
- **Then do:**
  - Set variable *"reclaimed_cost_mult_comparable"* = 1
  - Set variable *"reclaimed_cost_mult"* = -1
- **Otherwise:**
  - Set variable *"reclaimed_cost_mult_comparable"* = 1.3
  - Set variable *"reclaimed_cost_mult"* = -1.3

## Options (7)

1. Good to know. About your other services...
2. Reclaimed Corvette.
3. Reclaimed Corvette squadron.
4. Reclaimed Destroyer.
5. Reclaimed Cruiser.
6. Reclaimed Battleship.
7. Goodbye.

## Option 1 of 7: Good to know. About your other services...

Button text key: `enclave.310.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.305](https://www.stnewhorizons.org/ai/events/enclave.305.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)

## Option 2 of 7: Reclaimed Corvette.

Button text key: `enclave.320.b`

**Tooltip:** *Purchase a Corvette of a design once used by the \[salvager_reclaimed_corvette_country.GetName\].* (key `enclave.320.b.tt`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 150
  - Mult: Reclaimed Cost Mult Comparable

### Shows if

The option is only shown if:

- Target "salvager reclaimed corvette" exists
- **Not:** Country flag *"salvager_enclave_recently_reclaimed_all"* is set

### Effects

- Gain Energy Credits +150, Mult reclaimed_cost_mult
- ***Behind the scenes:***
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Create a new ship:**
        - Name:
        - Design: Event Target:Salvager Reclaimed Corvette
        - Graphical Culture: Event Target:Salvager Enclave Country
      - **Set Location:**
        - **Target:** root.capital_scope
  - Set variable *"reclaimed_ships_bought"* = 1
  - **Target "salvager enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 1`
  - Trigger event [enclave.320](https://www.stnewhorizons.org/ai/events/enclave.320.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.320.md) (`enclave.320`)

## Option 3 of 7: Reclaimed Corvette squadron.

Button text key: `enclave.320.bb`

**Tooltip:** *Purchase a small fleet of 10 Patrol Frigates, of a design once used by the \[salvager_reclaimed_corvette_country.GetName\]. This will occupy the Salvagers for some time; we will be unable to purchase other reclaimed ships for 2 years.* (key `enclave.320.bb.tt`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 1500
  - Mult: Reclaimed Cost Mult Comparable

### Shows if

The option is only shown if:

- Target "salvager reclaimed corvette" exists
- **None of these:**
  - Country flag *"salvager_enclave_recently_reclaimed_all"* is set
  - Set variable *"reclaimed_ships_bought"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
NOR = {
    has_country_flag = salvager_enclave_recently_reclaimed_all
    check_variable = {
        which = reclaimed_ships_bought
        value > 0
    }
}
```

### Effects

- Gain Energy Credits +1500, Mult reclaimed_cost_mult
- ***Behind the scenes:***
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Repeat while:**
        - `count = 10`
        - **Create a new ship:**
          - Name:
          - Design: Event Target:Salvager Reclaimed Corvette
          - Graphical Culture: Event Target:Salvager Enclave Country
      - **Set Location:**
        - **Target:** root.capital_scope
  - Set variable *"reclaimed_ships_bought"* = 10
  - **Target "salvager enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 5`
  - Trigger event [enclave.320](https://www.stnewhorizons.org/ai/events/enclave.320.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.320.md) (`enclave.320`)

## Option 4 of 7: Reclaimed Destroyer.

Button text key: `enclave.320.c`

**Tooltip:** *Purchase a Destroyer of a design once used by the \[salvager_reclaimed_destroyer_country.GetName\].* (key `enclave.320.c.tt`)

### Requires

The option can only be picked if:

- **Not:** Country flag *"salvager_enclave_recently_reclaimed_destroyer"* is set
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 300
  - Mult: Reclaimed Cost Mult Comparable

### Shows if

The option is only shown if:

- Target "salvager reclaimed destroyer" exists
- **Not:** Country flag *"salvager_enclave_recently_reclaimed_all"* is set

### Effects

- Gain Energy Credits +300, Mult reclaimed_cost_mult
- ***Behind the scenes:***
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Create a new ship:**
        - Name:
        - Design: Event Target:Salvager Reclaimed Destroyer
        - Graphical Culture: Event Target:Salvager Enclave Country
      - **Set Location:**
        - **Target:** root.capital_scope
  - Set variable *"reclaimed_ships_bought"* = 1
  - Set country flag *"salvager_enclave_recently_reclaimed_destroyer"* (30 days)
  - **Set Saved Date:**
    - Key: Salvager Destroyer Timer
    - +30 Days From Present
    - +30 Expires
  - **Target "salvager enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 2`
  - Trigger event [enclave.320](https://www.stnewhorizons.org/ai/events/enclave.320.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.320.md) (`enclave.320`)

### Flags set

`salvager_enclave_recently_reclaimed_destroyer`

## Option 5 of 7: Reclaimed Cruiser.

Button text key: `enclave.320.d`

**Tooltip:** *Purchase a Cruiser of a design once used by the \[salvager_reclaimed_cruiser_country.GetName\].* (key `enclave.320.d.tt`)

### Requires

The option can only be picked if:

- **Not:** Country flag *"salvager_enclave_recently_reclaimed_cruiser"* is set
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 600
  - Mult: Reclaimed Cost Mult Comparable

### Shows if

The option is only shown if:

- Target "salvager reclaimed cruiser" exists
- **Not:** Country flag *"salvager_enclave_recently_reclaimed_all"* is set

### Effects

- Gain Energy Credits +600, Mult reclaimed_cost_mult
- ***Behind the scenes:***
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Create a new ship:**
        - Name:
        - Design: Event Target:Salvager Reclaimed Cruiser
        - Graphical Culture: Event Target:Salvager Enclave Country
      - **Set Location:**
        - **Target:** root.capital_scope
  - Set variable *"reclaimed_ships_bought"* = 1
  - Set country flag *"salvager_enclave_recently_reclaimed_cruiser"* (60 days)
  - **Set Saved Date:**
    - Key: Salvager Cruiser Timer
    - +60 Days From Present
    - +60 Expires
  - **Target "salvager enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 3`
  - Trigger event [enclave.320](https://www.stnewhorizons.org/ai/events/enclave.320.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.320.md) (`enclave.320`)

### Flags set

`salvager_enclave_recently_reclaimed_cruiser`

## Option 6 of 7: Reclaimed Battleship.

Button text key: `enclave.320.e`

**Tooltip:** *Purchase a Battleship of a design once used by the \[salvager_reclaimed_battleship_country.GetName\].* (key `enclave.320.e.tt`)

### Requires

The option can only be picked if:

- **Not:** Country flag *"salvager_enclave_recently_reclaimed_battleship"* is set
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 1200
  - Mult: Reclaimed Cost Mult Comparable

### Shows if

The option is only shown if:

- Target "salvager reclaimed battleship" exists
- **Not:** Country flag *"salvager_enclave_recently_reclaimed_all"* is set

### Effects

- Gain Energy Credits +1200, Mult reclaimed_cost_mult
- ***Behind the scenes:***
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The root scope
      - **Create a new ship:**
        - Name:
        - Design: Event Target:Salvager Reclaimed Battleship
        - Graphical Culture: Event Target:Salvager Enclave Country
      - **Set Location:**
        - **Target:** root.capital_scope
  - Set variable *"reclaimed_ships_bought"* = 1
  - Set country flag *"salvager_enclave_recently_reclaimed_battleship"* (120 days)
  - **Set Saved Date:**
    - Key: Salvager Battleship Timer
    - +120 Days From Present
    - +120 Expires
  - **Target "salvager enclave country":**
    - **Add Trust:**
      - Who: Root
      - `amount = 4`
  - Trigger event [enclave.320](https://www.stnewhorizons.org/ai/events/enclave.320.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.320.md) (`enclave.320`)

### Flags set

`salvager_enclave_recently_reclaimed_battleship`

## Option 7 of 7: Goodbye.

Button text key: `GOODBYE`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **If the following is true:**
    - Set variable *"reclaimed_ships_bought"* = \[object Object\]
  - **Then do:**
    - Set country flag *"salvager_enclave_recently_reclaimed_all"* (720 days)
    - **Set Saved Date:**
      - Key: Reclaimed Vessel Timer
      - +720 Days From Present
      - +720 Expires
    - Trigger event [enclave.321](https://www.stnewhorizons.org/ai/events/enclave.321.md) after 720 days

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
hidden_effect = {
    if = {
        limit = {
            check_variable = {
                which = reclaimed_ships_bought
                value >= 10
            }
        }
        set_timed_country_flag = {
            flag = salvager_enclave_recently_reclaimed_all
            days = 720
        }
        set_saved_date = {
            key = reclaimed_vessel_timer
            days_from_present = 720
            expires = 720
        }
        country_event = {
            id = enclave.321
            days = 720
        }
    }
}
```

## Triggered By (6)

Events that fire this event:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) - via option 2 "What reclaimed vessels do you have?"
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.315.md) (`enclave.315`) - via option 2 "What reclaimed vessels do you have?"
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.320.md) (`enclave.320`) - via option 2 "Reclaimed Corvette.", option 3 "Reclaimed Corvette squadron.", option 4 "Reclaimed Destroyer.", option 5 "Reclaimed Cruiser.", option 6 "Reclaimed Battleship."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.325.md) (`enclave.325`) - via option 2 "What reclaimed vessels do you have?"
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.341.md) (`enclave.341`) - via option 2 "What reclaimed vessels do you have?"
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.342.md) (`enclave.342`) - via option 2 "What reclaimed vessels do you have?"

## Triggers (3)

Events this event fires:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) - from option 1
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.320.md) (`enclave.320`) - from option 2, option 3, option 4, option 5, option 6
- [`enclave.321`](https://www.stnewhorizons.org/ai/events/enclave.321.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md)
- depth 1: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.320.md) (`enclave.320`) <- **this event**

## Flags set by this event

`salvager_enclave_recently_reclaimed_all`, `salvager_enclave_recently_reclaimed_battleship`, `salvager_enclave_recently_reclaimed_cruiser`, `salvager_enclave_recently_reclaimed_destroyer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
