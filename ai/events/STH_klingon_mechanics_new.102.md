# Remove planet from Great House

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.102`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.102](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Remove planet from Great House (text key `STH_klingon_mechanics_new.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Qapla', \[Root.Owner.GetRulerTitle\]! We urge you to reconsider this action my Chancellor.

## Description variant 2 of 3

This dishonourable act will not go unpunished.

## Description variant 3 of 3

qaleghqa'neS, Epetai \[Root.Owner.GetRulerName\]. It is I \[houseLeader.GetName\], Gin'tak of our house while you lead the Empire to glory. As you desire my Chancellor.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"factionCountryEngaged"* is set
  - Remember this as target *"factionCountryTemp"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - **None of the following:**
        - **The planet:**
          - Has Carrier Flag: Khitomer Planet
    - Remember this as target *"planetChoice1"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
      - **None of these:**
        - Target "planetChoice1" exists AND Is the same as Target "planetChoice1"
        - **The planet:**
          - Has Carrier Flag: Khitomer Planet
    - Remember this as target *"planetChoice2"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
      - **None of these:**
        - Target "planetChoice1" exists AND Is the same as Target "planetChoice1"
        - Target "planetChoice2" exists AND Is the same as Target "planetChoice2"
        - **The planet:**
          - Has Carrier Flag: Khitomer Planet
    - Remember this as target *"planetChoice3"*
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

1. Return \[planetChoice1.GetName\] to the Empire.
2. Return \[planetChoice2.GetName\] to the Empire.
3. Return \[planetChoice3.GetName\] to the Empire.
4. Return \[planetChoice1.GetName\] to the Empire.
5. Return \[planetChoice2.GetName\] to the Empire.
6. Return \[planetChoice3.GetName\] to the Empire.
7. Back.
8. Close channel.

## Option 1 of 8: Return \[planetChoice1.GetName\] to the Empire.

Button text key: `STH_klingon_mechanics_new.102.a`

### Requires

The option can only be picked if:

- Target "planetChoice1" exists

### Shows if

The option is only shown if:

- Target "planetChoice1" exists
- **Not:** Global flag *"klingon_great_houses_reject"* is set

### Effects

- Custom Gui: STH Yellow Option
- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Set country flag *"extantHouse"* (2 days)
- ***Behind the scenes:***
  - **Target "planetChoice1":**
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

## Option 2 of 8: Return \[planetChoice2.GetName\] to the Empire.

Button text key: `STH_klingon_mechanics_new.102.b`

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
  - **Target "planetChoice2":**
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

## Option 3 of 8: Return \[planetChoice3.GetName\] to the Empire.

Button text key: `STH_klingon_mechanics_new.102.c`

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
  - **Target "planetChoice3":**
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

## Option 4 of 8: Return \[planetChoice1.GetName\] to the Empire.

Button text key: `STH_klingon_mechanics_new.102.a`

### Requires

The option can only be picked if:

- Target "planetChoice1" exists

### Shows if

The option is only shown if:

- Target "planetChoice1" exists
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

## Option 5 of 8: Return \[planetChoice2.GetName\] to the Empire.

Button text key: `STH_klingon_mechanics_new.102.b`

### Requires

The option can only be picked if:

- Target "planetChoice2" exists

### Shows if

The option is only shown if:

- Target "planetChoice2" exists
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

## Option 6 of 8: Return \[planetChoice3.GetName\] to the Empire.

Button text key: `STH_klingon_mechanics_new.102.c`

### Requires

The option can only be picked if:

- Target "planetChoice3" exists

### Shows if

The option is only shown if:

- Target "planetChoice3" exists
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

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) - via option 2 "Remove control of a planet."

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
- depth 4: [Remove planet from Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.102.md) (`STH_klingon_mechanics_new.102`) <- **this event**

## Flags set by this event

`extantHouse`, `great_house_planet_rebel`, `klingon_great_houses_reject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
