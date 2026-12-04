# Remove Great House Control of a System

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.110`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.110](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Remove Great House Control of a System (text key `STH_klingon_mechanics_new.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

If this is the will of our House Leader than it shall be done.

## Description variant 2 of 2

This is another foolish and dishonorable decision by a Chancellor who knows no honour and has no understanding of success.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"factionCountryEngaged"* is set
  - Remember this as target *"factionCountryTemp"*
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "factionCountryTemp"
    - Remember this as target *"systemChoice1"*
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "factionCountryTemp"
      - **Not:** Is the same as Target "systemChoice1"
    - Remember this as target *"systemChoice2"*
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "factionCountryTemp"
      - **None of these:**
        - Is the same as Target "systemChoice1"
        - Is the same as Target "systemChoice2"
    - Remember this as target *"systemChoice3"*
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "factionCountryTemp"
      - **None of these:**
        - Is the same as Target "systemChoice1"
        - Is the same as Target "systemChoice2"
        - Is the same as Target "systemChoice3"
    - Remember this as target *"systemChoice4"*
- **Randomly choose one of:**
  - **90:**
  - **10:**
    - **Modifier:**
      - `factor = 8`
      - **Target "factionCountryTemp":**
        - Is Disloyal To: Event Target:Klingon Empire
        - **Their Opinion:**
          - Who: Event Target:Klingon Empire
          - Value: at most 0
    - **Modifier:**
      - `factor = 0`
      - The leader exists
      - **The owner -> The leader:**
        - Is the same as The root scope -> The leader
    - Set global flag *"klingon_great_houses_reject"* (2 days)

## Options (8)

1. Return \[systemChoice1.GetName\] to the Empire.
2. Return \[systemChoice2.GetName\] to the Empire.
3. Return \[systemChoice3.GetName\] to the Empire.
4. Return \[systemChoice1.GetName\] to the Empire.
5. Return \[systemChoice2.GetName\] to the Empire.
6. Return \[systemChoice3.GetName\] to the Empire.
7. Back.
8. Close channel.

## Option 1 of 8: Return \[systemChoice1.GetName\] to the Empire.

Button text key: `STH_klingon_mechanics_new.110.a`

### Requires

The option can only be picked if:

- Target "systemChoice1" exists

### Shows if

The option is only shown if:

- Target "systemChoice1" exists
- **Not:** Global flag *"klingon_great_houses_reject"* is set

### Effects

- Custom Gui: STH Yellow Option
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"extantHouse"* (2 days)
- ***Behind the scenes:***
  - **Target "systemChoice1":**
    - **Starbase:**
      - Transfer ownership to: Target "klingon empire"
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as Target "factionCountryTemp"
      - -25 Add Loyalty
  - **Target "factionCountryTemp":**
    - Apply opinion modifier *"opinion_house_removed_stewardship"* towards Target "klingon empire"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Country flag *"gainedPlanet"* is set

### Flags set

`extantHouse`

## Option 2 of 8: Return \[systemChoice2.GetName\] to the Empire.

Button text key: `STH_klingon_mechanics_new.110.b`

### Requires

The option can only be picked if:

- Target "planetChoice2" exists

### Shows if

The option is only shown if:

- Target "planetChoice2" exists
- **Not:** Global flag *"klingon_great_houses_reject"* is set

### Effects

- Custom Gui: STH Yellow Option
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"extantHouse"* (2 days)
- ***Behind the scenes:***
  - **Target "systemChoice2":**
    - **Starbase:**
      - Transfer ownership to: Target "klingon empire"
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as Target "factionCountryTemp"
      - -25 Add Loyalty
  - **Target "factionCountryTemp":**
    - Apply opinion modifier *"opinion_house_removed_stewardship"* towards Target "klingon empire"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Country flag *"gainedPlanet"* is set

### Flags set

`extantHouse`

## Option 3 of 8: Return \[systemChoice3.GetName\] to the Empire.

Button text key: `STH_klingon_mechanics_new.110.c`

### Requires

The option can only be picked if:

- Target "planetChoice3" exists

### Shows if

The option is only shown if:

- Target "planetChoice3" exists
- **Not:** Global flag *"klingon_great_houses_reject"* is set

### Effects

- Custom Gui: STH Yellow Option
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"extantHouse"* (2 days)
- ***Behind the scenes:***
  - **Target "systemChoice3":**
    - **Starbase:**
      - Transfer ownership to: Target "klingon empire"
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as Target "factionCountryTemp"
      - -25 Add Loyalty
  - **Target "factionCountryTemp":**
    - Apply opinion modifier *"opinion_house_removed_stewardship"* towards Target "klingon empire"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Country flag *"gainedPlanet"* is set

### Flags set

`extantHouse`

## Option 4 of 8: Return \[systemChoice1.GetName\] to the Empire.

Button text key: `STH_klingon_mechanics_new.110.a`

### Requires

The option can only be picked if:

- Target "systemChoice1" exists

### Shows if

The option is only shown if:

- Target "systemChoice1" exists
- Global flag *"klingon_great_houses_reject"* is set

### Effects

- Custom Gui: STH Yellow Option
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"extantHouse"* (2 days)
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as Target "factionCountryTemp"
      - -60 Add Loyalty
  - **Target "factionCountryTemp":**
    - Set country flag *"great_house_planet_rebel"* (4 days)
    - Apply opinion modifier *"opinion_stole_a_world_from_us"* towards Target "klingon empire"
  - Trigger event [STH_klingon_mechanics_new.120](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.120.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Country flag *"gainedPlanet"* is set

### Triggers events

- [\[factionCountryTemp.GetName\] has rebelled](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.120.md) (`STH_klingon_mechanics_new.120`)

### Flags set

`extantHouse`, `great_house_planet_rebel`

## Option 5 of 8: Return \[systemChoice2.GetName\] to the Empire.

Button text key: `STH_klingon_mechanics_new.110.b`

### Requires

The option can only be picked if:

- Target "systemChoice2" exists

### Shows if

The option is only shown if:

- Target "systemChoice2" exists
- Global flag *"klingon_great_houses_reject"* is set

### Effects

- Custom Gui: STH Yellow Option
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"extantHouse"* (2 days)
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as Target "factionCountryTemp"
      - -60 Add Loyalty
  - **Target "factionCountryTemp":**
    - Set country flag *"great_house_planet_rebel"* (4 days)
    - Apply opinion modifier *"opinion_stole_a_world_from_us"* towards Target "klingon empire"
  - Trigger event [STH_klingon_mechanics_new.120](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.120.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Country flag *"gainedPlanet"* is set

### Triggers events

- [\[factionCountryTemp.GetName\] has rebelled](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.120.md) (`STH_klingon_mechanics_new.120`)

### Flags set

`extantHouse`, `great_house_planet_rebel`

## Option 6 of 8: Return \[systemChoice3.GetName\] to the Empire.

Button text key: `STH_klingon_mechanics_new.110.c`

### Requires

The option can only be picked if:

- Target "systemChoice3" exists

### Shows if

The option is only shown if:

- Target "systemChoice3" exists
- Global flag *"klingon_great_houses_reject"* is set

### Effects

- Custom Gui: STH Yellow Option
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"extantHouse"* (2 days)
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as Target "factionCountryTemp"
      - -60 Add Loyalty
  - **Target "factionCountryTemp":**
    - Set country flag *"great_house_planet_rebel"* (4 days)
    - Apply opinion modifier *"opinion_stole_a_world_from_us"* towards Target "klingon empire"
  - Trigger event [STH_klingon_mechanics_new.120](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.120.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Country flag *"gainedPlanet"* is set

### Triggers events

- [\[factionCountryTemp.GetName\] has rebelled](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.120.md) (`STH_klingon_mechanics_new.120`)

### Flags set

`extantHouse`, `great_house_planet_rebel`

## Option 7 of 8: Back.

Button text key: `STH_klingon_mechanics.103.z`

### Effects

- Custom Gui: STH Yellow Option
- Trigger event [STH_klingon_mechanics_new.100](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md)

### Triggers events

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)

## Option 8 of 8: Close channel.

Button text key: `STH_klingon_mechanics.100.z`

### Effects

- Custom Gui: STH Yellow Option
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"factionCountryTemp"* is set
    - Remove country flag *"factionCountryTemp"*

## Triggered By (1)

Events that fire this event:

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) - via option 3 "Remove control of a system."

## Triggers (2)

Events this event fires:

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) - from option 7
- [\[factionCountryTemp.GetName\] has rebelled](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.120.md) (`STH_klingon_mechanics_new.120`) - from option 4, option 5, option 6

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`)
- depth 3: [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)
- depth 4: [Remove Great House Control of a System](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.110.md) (`STH_klingon_mechanics_new.110`) <- **this event**

## Flags set by this event

`extantHouse`, `great_house_planet_rebel`, `klingon_great_houses_reject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
