# Commandeer a Fleet

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.106`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.106](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.106)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Commandeer a Fleet (text key `STH_klingon_mechanics_new.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

The Empire is in need of the services of all loyal ships and crew. We demand a fleet is placed under the control of the Imperial Navy command. Failure to comply will be seen as most dishonourable.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Get House Leader Or Gin Tak: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"factionCountryTemp"* is set
  - Remember this as target *"factionCountryTemp"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
    - Remember this as target *"fleetChoice1"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - **None of these:**
        - Target "fleetChoice1" exists AND Is the same as Target "fleetChoice1"
    - Remember this as target *"fleetChoice2"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - **None of these:**
        - Target "fleetChoice1" exists AND Is the same as Target "fleetChoice1"
        - Target "fleetChoice2" exists AND Is the same as Target "fleetChoice2"
    - Remember this as target *"fleetChoice3"*

## Options (5)

1. Transfer \[fleetChoice1.GetName\].
2. Transfer \[fleetChoice2.GetName\].
3. Transfer \[fleetChoice3.GetName\].
4. Back.
5. Close channel.

## Option 1 of 5: Transfer \[fleetChoice1.GetName\].

Button text key: `STH_klingon_mechanics_new.106.a`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 299
- **Resource Stockpile Compare:**
  - Resource: Unity
  - Value: more than 249

### Shows if

The option is only shown if:

- Target "fleetChoice1" exists

### Effects

- Custom Gui: STH Yellow Option
- Gain Unity -250, Influence -300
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
      - -55 Add Loyalty
  - **Target "factionCountryTemp":**
    - Apply opinion modifier *"opinion_house_took_a_fleet"* towards Target "klingon empire"
  - **Target "fleetChoice1":**
    - Set fleet flag *"great_house_acquired_fleet"*
    - Set Location: Event Target:Klingon Empire
    - Transfer ownership to: Target "klingon empire"

### Flags set

`great_house_acquired_fleet`

## Option 2 of 5: Transfer \[fleetChoice2.GetName\].

Button text key: `STH_klingon_mechanics_new.106.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 299
- **Resource Stockpile Compare:**
  - Resource: Unity
  - Value: more than 249

### Shows if

The option is only shown if:

- Target "fleetChoice2" exists

### Effects

- Custom Gui: STH Yellow Option
- Gain Unity -250, Influence -300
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
      - -55 Add Loyalty
  - **Target "factionCountryTemp":**
    - Apply opinion modifier *"opinion_house_took_a_fleet"* towards Target "klingon empire"
  - **Target "fleetChoice2":**
    - Set fleet flag *"great_house_acquired_fleet"*
    - Transfer ownership to: Target "klingon empire"

### Flags set

`great_house_acquired_fleet`

## Option 3 of 5: Transfer \[fleetChoice3.GetName\].

Button text key: `STH_klingon_mechanics_new.106.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 299
- **Resource Stockpile Compare:**
  - Resource: Unity
  - Value: more than 249

### Shows if

The option is only shown if:

- Target "fleetChoice3" exists

### Effects

- Custom Gui: STH Yellow Option
- Gain Unity -250, Influence -300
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
      - -55 Add Loyalty
  - **Target "factionCountryTemp":**
    - Apply opinion modifier *"opinion_house_took_a_fleet"* towards Target "klingon empire"
  - **Target "fleetChoice3":**
    - Set fleet flag *"great_house_acquired_fleet"*
    - Transfer ownership to: Target "klingon empire"

### Flags set

`great_house_acquired_fleet`

## Option 4 of 5: Back.

Button text key: `STH_klingon_mechanics.103.z`

### Effects

- Custom Gui: STH Yellow Option
- Trigger event [STH_klingon_mechanics_new.100](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md)

### Triggers events

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)

## Option 5 of 5: Close channel.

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

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) - via option 7 "Take control of House Fleet."

## Triggers (1)

Events this event fires:

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) - from option 4

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`)
- depth 3: [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)
- depth 4: [Commandeer a Fleet](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.106.md) (`STH_klingon_mechanics_new.106`) <- **this event**

## Flags set by this event

`great_house_acquired_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
