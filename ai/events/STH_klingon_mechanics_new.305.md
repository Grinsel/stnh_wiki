# Fleet Transfer

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.305`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.305](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.305)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Fleet Transfer (text key `STH_klingon_mechanics_new.305.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

Our noble House gladly accepted any spare ships that you have to offer to ensure that we continue to grow strong!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"factionCountryTempfleet"* is set
  - Remember this as target *"factionCountryTempfleet"*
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
4. Request a revised list.
5. Back.

## Option 1 of 5: Transfer \[fleetChoice1.GetName\].

Button text key: `theFederation.1202.a`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 99
- **Resource Stockpile Compare:**
  - Resource: Unity
  - Value: more than 49

### Shows if

The option is only shown if:

- Target "fleetChoice1" exists

### Effects

- Set country flag *"great_house_fleet_cooldown"* (2000 days)
- Gain Influence -100, Unity -50
- ***Behind the scenes:***
  - **Target "fleetChoice1":**
    - **If the following is true:**
      - The leader exists
    - **Then do:**
      - **The leader:**
        - Unassign leader
    - Set fleet flag *"great_house_acquired_fleet"*
    - Set Location: Event Target:FactionCountryTempfleet.Overlord.Capital Scope
    - Transfer ownership to: Target "factionCountryTempfleet"
  - **Target "factionCountryTempfleet":**
    - Apply opinion modifier *"opinion_house_honourable_action"* towards The root scope

### Flags set

`great_house_acquired_fleet`, `great_house_fleet_cooldown`

## Option 2 of 5: Transfer \[fleetChoice2.GetName\].

Button text key: `theFederation.1202.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 99
- **Resource Stockpile Compare:**
  - Resource: Unity
  - Value: more than 49

### Shows if

The option is only shown if:

- Target "fleetChoice2" exists

### Effects

- Set country flag *"great_house_fleet_cooldown"* (2000 days)
- Gain Influence -100, Unity -50
- ***Behind the scenes:***
  - **Target "fleetChoice2":**
    - **If the following is true:**
      - The leader exists
    - **Then do:**
      - **The leader:**
        - Unassign leader
    - Set fleet flag *"great_house_acquired_fleet"*
    - Set Location: Event Target:FactionCountryTempfleet.Overlord.Capital Scope
    - Transfer ownership to: Target "factionCountryTempfleet"
  - **Target "factionCountryTempfleet":**
    - Apply opinion modifier *"opinion_house_honourable_action"* towards The root scope

### Flags set

`great_house_acquired_fleet`, `great_house_fleet_cooldown`

## Option 3 of 5: Transfer \[fleetChoice3.GetName\].

Button text key: `theFederation.1202.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 99
- **Resource Stockpile Compare:**
  - Resource: Unity
  - Value: more than 49

### Shows if

The option is only shown if:

- Target "fleetChoice3" exists

### Effects

- Set country flag *"great_house_fleet_cooldown"* (2000 days)
- Gain Influence -100, Unity -50
- ***Behind the scenes:***
  - **Target "fleetChoice3":**
    - **If the following is true:**
      - The leader exists
    - **Then do:**
      - **The leader:**
        - Unassign leader
    - Set fleet flag *"great_house_acquired_fleet"*
    - Set Location: Event Target:FactionCountryTempfleet.Overlord.Capital Scope
    - Transfer ownership to: Target "factionCountryTempfleet"
  - **Target "factionCountryTempfleet":**
    - Apply opinion modifier *"opinion_house_honourable_action"* towards The root scope

### Flags set

`great_house_acquired_fleet`, `great_house_fleet_cooldown`

## Option 4 of 5: Request a revised list.

Button text key: `theFederation.170.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics_new.305](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.305.md)

### Triggers events

- [Fleet Transfer](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.305.md) (`STH_klingon_mechanics_new.305`)

## Option 5 of 5: Back.

Button text key: `theFederation.170.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_klingon_mechanics_new.300](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.300.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"factionCountryTempfleet"* is set
  - Remove country flag *"factionCountryTempfleet"*

### Triggers events

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.300.md) (`STH_klingon_mechanics_new.300`)

## Triggered By (2)

Events that fire this event:

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.300.md) (`STH_klingon_mechanics_new.300`) - via option 7 "Transfer a fleet to this house."
- [Fleet Transfer](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.305.md) (`STH_klingon_mechanics_new.305`) - via option 4 "Request a revised list."

## Triggers (2)

Events this event fires:

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.300.md) (`STH_klingon_mechanics_new.300`) - from option 5
- [Fleet Transfer](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.305.md) (`STH_klingon_mechanics_new.305`) - from option 4

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`)
- depth 3: [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)
- depth 4: [`STH_klingon_mechanics_new.90`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.90.md)
- depth 5: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.300.md) (`STH_klingon_mechanics_new.300`)
- depth 6: [Fleet Transfer](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.305.md) (`STH_klingon_mechanics_new.305`) <- **this event**

## Flags set by this event

`great_house_acquired_fleet`, `great_house_fleet_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
