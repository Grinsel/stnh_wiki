# Commision a new House Shipyard

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1507`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1507](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1507)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Commision a new House Shipyard (text key `STH_klingon_mechanics.1507.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

\[klingon_house_missing_shipyards.GetName\] stands ready to receive its new Shipyards Chancellor!

Which world require our protection.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Country flag *"klingon_house_missing_shipyards"* is set
  - Remember this as target *"klingon_house_missing_shipyards"*
- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this as target *"capital_target"*
- **Random Galaxy Planet:**
  - **Where:**
    - Is owned by Target "klingon house missing shipyards"
    - **None of the following:**
      - **Any Fleet In Orbit:**
        - Fleet flag *"great_house_shipyard"* is set
  - Remember this as target *"klingon_house_missing_planet_1"*
- **Pick a random owned planet:**
  - **Where:**
    - **None of these:**
      - **The planet:**
        - **Any Fleet In Orbit:**
          - Fleet flag *"great_house_shipyard"* is set
      - Target "klingon house missing planet 1" exists AND Is the same as Target "klingon house missing planet 1"
  - Remember this as target *"klingon_house_missing_planet_2"*
- **Pick a random owned planet:**
  - **Where:**
    - **None of these:**
      - **The planet:**
        - **Any Fleet In Orbit:**
          - Fleet flag *"great_house_shipyard"* is set
      - Target "klingon house missing planet 1" exists AND Is the same as Target "klingon house missing planet 1"
      - Target "klingon house missing planet 2" exists AND Is the same as Target "klingon house missing planet 2"
  - Remember this as target *"klingon_house_missing_planet_3"*
- **Pick a random owned planet:**
  - **Where:**
    - Is a colony
    - **None of these:**
      - Target "klingon house missing planet 1" exists AND Is the same as Target "klingon house missing planet 1"
      - Target "klingon house missing planet 2" exists AND Is the same as Target "klingon house missing planet 2"
      - Target "klingon house missing planet 3" exists AND Is the same as Target "klingon house missing planet 3"
  - Remember this as target *"klingon_house_missing_shipyards_4"*
- **Pick a random owned planet:**
  - **Where:**
    - **None of these:**
      - Target "klingon house missing planet 1" exists AND Is the same as Target "klingon house missing planet 1"
      - Target "klingon house missing planet 2" exists AND Is the same as Target "klingon house missing planet 2"
      - Target "klingon house missing planet 3" exists AND Is the same as Target "klingon house missing planet 3"
      - Target "klingon house missing planet 4" exists AND Is the same as Target "klingon house missing planet 4"
  - Remember this as target *"klingon_house_missing_shipyards_5"*

## Options (8)

1. \[klingon_house_missing_planet_1.GetName\].
2. \[klingon_house_missing_planet_2.GetName\].
3. \[klingon_house_missing_planet_3.GetName\].
4. \[klingon_house_missing_planet_4.GetName\].
5. \[klingon_house_missing_planet_5.GetName\].
6. Our Capital.
7. Revise List.
8. Back.

## Option 1 of 8: \[klingon_house_missing_planet_1.GetName\].

Button text key: `STH_klingon_mechanics.1507.a`

### Shows if

The option is only shown if:

- Target "klingon house missing planet 1" exists

### Effects

- **Target "klingon house missing planet 1":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
      - Can Disband: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[Klingon House Missing Shipyards.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "klingon house missing shipyards"
      - Set fleet flag *"great_house_shipyard"*
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** prev
        - +50 Distance
        - Angle:
- **Target "klingon house missing shipyards":**
  - Apply opinion modifier *"opinion_granted_land"* towards Target "klingon empire"
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - **Every Owned Starbase:**
    - Set Ship Construction Type: Starbase Shipyard

### Flags set

`great_house_shipyard`

## Option 2 of 8: \[klingon_house_missing_planet_2.GetName\].

Button text key: `STH_klingon_mechanics.1507.b`

### Shows if

The option is only shown if:

- Target "klingon house missing planet 2" exists

### Effects

- **Target "klingon house missing planet 2":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
      - Can Disband: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[Klingon House Missing Shipyards.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "klingon house missing shipyards"
      - Set fleet flag *"great_house_shipyard"*
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** prev
        - +50 Distance
        - Angle:
- **Target "klingon house missing shipyards":**
  - Apply opinion modifier *"opinion_granted_land"* towards Target "klingon empire"

### Flags set

`great_house_shipyard`

## Option 3 of 8: \[klingon_house_missing_planet_3.GetName\].

Button text key: `STH_klingon_mechanics.1507.c`

### Shows if

The option is only shown if:

- Target "klingon house missing planet 3" exists

### Effects

- **Target "klingon house missing planet 3":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
      - Can Disband: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[Klingon House Missing Shipyards.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "klingon house missing shipyards"
      - Set fleet flag *"great_house_shipyard"*
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** prev
        - +50 Distance
        - Angle:
- **Target "klingon house missing shipyards":**
  - Apply opinion modifier *"opinion_granted_land"* towards Target "klingon empire"

### Flags set

`great_house_shipyard`

## Option 4 of 8: \[klingon_house_missing_planet_4.GetName\].

Button text key: `STH_klingon_mechanics.1507.d`

### Shows if

The option is only shown if:

- Target "klingon house missing planet 4" exists

### Effects

- **Target "klingon house missing planet 4":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
      - Can Disband: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[Klingon House Missing Shipyards.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "klingon house missing shipyards"
      - Set fleet flag *"great_house_shipyard"*
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** prev
        - +30 Distance
        - +90 Angle
- **Target "klingon house missing shipyards":**
  - Apply opinion modifier *"opinion_granted_land"* towards Target "klingon empire"

### Flags set

`great_house_shipyard`

## Option 5 of 8: \[klingon_house_missing_planet_5.GetName\].

Button text key: `STH_klingon_mechanics.1507.e`

### Shows if

The option is only shown if:

- Target "klingon house missing planet 5" exists

### Effects

- **Target "klingon house missing planet 5":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
      - Can Disband: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[Klingon House Missing Shipyards.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "klingon house missing shipyards"
      - Set fleet flag *"great_house_shipyard"*
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** prev
        - +179 Distance
        - +200 Angle
- **Target "klingon house missing shipyards":**
  - Apply opinion modifier *"opinion_granted_land"* towards Target "klingon empire"

### Flags set

`great_house_shipyard`

## Option 6 of 8: Our Capital.

Button text key: `STH_klingon_mechanics.1507.g`

### Shows if

The option is only shown if:

- Target "klingon house missing planet 5" exists

### Effects

- **Target "capital target":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **no**
      - Can Disband: **no**
    - **Name:**
      - Key: $1$ Shipyard
      - Variable String: \\\[Klingon House Missing Shipyards.GetName\]
    - **Effect:**
      - Transfer ownership to: Target "klingon house missing shipyards"
      - Set fleet flag *"great_house_shipyard"*
      - **Create a new ship:**
        - Name: Shipyard
        - Random Existing Design: Great House Starbase
        - Graphical Culture: Klingon
        - Prefix: **no**
      - **Set Location:**
        - **Target:** root.capital_scope
        - +30 Distance
        - Angle:
- **Target "klingon house missing shipyards":**
  - Apply opinion modifier *"opinion_granted_land"* towards Target "klingon empire"

### Flags set

`great_house_shipyard`

## Option 7 of 8: Revise List.

Button text key: `STH_klingon_mechanics.1507.f`

### Effects

- Trigger event [STH_klingon_mechanics.1507](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md)

### Triggers events

- [Commision a new House Shipyard](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md) (`STH_klingon_mechanics.1507`)

## Option 8 of 8: Back.

Button text key: `STH_klingon_mechanics.1504.z`

### Effects

- Trigger event [STH_klingon_mechanics.1010](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)

## Triggered By (2)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1504.md) (`STH_klingon_mechanics.1504`) - via option 1 "\[klingon_house_missing_shipyards_1.GetName\].", option 2 "\[klingon_house_missing_shipyards_2.GetName\].", option 3 "\[klingon_house_missing_shipyards_3.GetName\].", option 4 "\[klingon_house_missing_shipyards_4.GetName\]."
- [Commision a new House Shipyard](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md) (`STH_klingon_mechanics.1507`) - via option 7 "Revise List."

## Triggers (2)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - from option 8
- [Commision a new House Shipyard](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md) (`STH_klingon_mechanics.1507`) - from option 7

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Commision a new House Shipyard](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1507.md) (`STH_klingon_mechanics.1507`) <- **this event**

## Flags set by this event

`great_house_shipyard`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
