# \[salvager_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.315`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.315](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.315)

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

## Description

Thank you! Your reclaimed materials will be with you shortly.

## Trigger Conditions

The event can only fire if:

- Target "salvager enclave country" exists

## Options (7)

1. We'd like to scrap a fleet.
2. What reclaimed vessels do you have?
3. Tell us about Salvage Works buildings.
4. We'd like you to salvage some debris.
5. Can you help us with engineering research?
6. Goodbye.
7. ...

## Option 1 of 7: We'd like to scrap a fleet.

Button text key: `enclave.305.a`

**Tooltip:** *Task the Salvagers with converting a fleet of our choosing back into Alloys.* (key `salvager_tt_scrapfleet`)

### Requires

The option can only be picked if:

- **Not:** Country flag *"salvager_enclave_recently_scrapped"* is set

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Salvager Enclave Country
  - Is homicidal

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.310](https://www.stnewhorizons.org/ai/events/enclave.310.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.310.md) (`enclave.310`)

## Option 2 of 7: What reclaimed vessels do you have?

Button text key: `enclave.305.b`

**Tooltip:** *Purchase ships based on designs used by other empires.* (key `salvager_tt_reclaimedvessel`)

### Requires

The option can only be picked if:

- We have met other empires with salvageable ship designs.
- **Count Playable Country:**
  - **Where:**
    - **None of these:**
      - Is the same as The root scope
      - Has ascension perk **Mk. 25 Warp Sensor**
  - Count: more than 1
- **Not:** Country flag *"salvager_enclave_recently_reclaimed_all"* is set

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Salvager Enclave Country
  - Is homicidal

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.320](https://www.stnewhorizons.org/ai/events/enclave.320.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.320.md) (`enclave.320`)

## Option 3 of 7: Tell us about Salvage Works buildings.

Button text key: `enclave.305.c`

**Tooltip:** *Purchase a unique Starbase Building.* (key `salvager_tt_salvageworks`)

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Salvager Enclave Country
  - Is homicidal
  - Country flag *"salvager_enclave_bought_salvage_works"* is set
- **Target "salvager enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 30

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.330](https://www.stnewhorizons.org/ai/events/enclave.330.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.330.md) (`enclave.330`)

## Option 4 of 7: We'd like you to salvage some debris.

Button text key: `enclave.305.e`

**Tooltip:** *Task the Salvagers with investigating Debris for us. We will receive Research and Alloys.* (key `salvager_tt_commissionsalvage`)

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Salvager Enclave Country
  - Is homicidal
- **Target "salvager enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 10

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.340](https://www.stnewhorizons.org/ai/events/enclave.340.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.340.md) (`enclave.340`)

## Option 5 of 7: Can you help us with engineering research?

Button text key: `enclave.305.f`

### Requires

The option can only be picked if:

- **Not:** Has active modifier **Salvager Insight**

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Salvager Enclave Country
  - Is homicidal
- **Target "salvager enclave country":**
  - **Trust:**
    - Who: Root
    - Value: at least 10

### Effects

- ***Behind the scenes:***
  - Trigger event [enclave.345](https://www.stnewhorizons.org/ai/events/enclave.345.md)

### Triggers events

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.345.md) (`enclave.345`)

## Option 6 of 7: Goodbye.

Button text key: `GOODBYE`

### Shows if

The option is only shown if:

- **None of these:**
  - Is Hostile: Event Target:Salvager Enclave Country
  - Is homicidal

## Option 7 of 7: ...

Button text key: `DOTDOTDOT`

### Shows if

The option is only shown if:

- Is Hostile: Event Target:Salvager Enclave Country OR Is homicidal

## After Effects

Executed after the player has picked an option (whichever it is):

- Set country flag *"salvager_enclave_diplomacy_engaged"*

## Triggered By (1)

Events that fire this event:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.310.md) (`enclave.310`) - via option 2 "Scrap the \[scrappable_fleet_1.GetName\].", option 3 "Scrap the \[scrappable_fleet_2.GetName\].", option 4 "Scrap the \[scrappable_fleet_3.GetName\].", option 5 "Scrap the \[scrappable_fleet_4.GetName\]."

## Triggers (5)

Events this event fires:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.310.md) (`enclave.310`) - from option 1
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.320.md) (`enclave.320`) - from option 2
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.330.md) (`enclave.330`) - from option 3
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.340.md) (`enclave.340`) - from option 4
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.345.md) (`enclave.345`) - from option 5

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md)
- depth 1: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.310.md) (`enclave.310`)
- depth 3: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.315.md) (`enclave.315`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
