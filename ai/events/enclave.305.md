# \[salvager_enclave_country.GetName\]

- **Type:** Event
- **ID:** `enclave.305`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.305](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.305)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** \[salvager_enclave_country.GetName\] (text key `enclave.305.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:salvager_enclave_system`
- **Picture:** `salvagers_room` ([image](https://www.stnewhorizons.org/pictures/salvagers_room.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Pleased to make your acquaintance! On behalf of the \[salvager_enclave_country.GetName\], I welcome you to our humble, interstellar workshop.

Say... I'd recognize those keel fixtures anywhere - some fine work. We make a habit of keeping up with what's flying in the galaxy, try to keep up with local trends. But where was I..?

Ah yes: welcome! How can we facilitate your salvage and reclamation needs?

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"salvager_enclave_diplomacy_engaged"* is set
  - Is Hostile: Event Target:Salvager Enclave Country
  - Is homicidal

## Description variant 2 of 4

Hello again! Busy times, these - I trust your empire's affairs are running smoothly? I dare say we're all abuzz here, as usual. Idle \[salvager_enclave_country.species.GetHandNamePlural\] make fast work of outdated colony ships...

**Condition** (this text is used if):

- Country flag *"salvager_enclave_diplomacy_engaged"* is set
- **None of these:**
  - Is Hostile: Event Target:Salvager Enclave Country
  - Is homicidal

## Description variant 3 of 4

Great to see you again! Don't mind those scraping and moaning sounds. We have, uh... Guests, at the moment! They're a bit on the larger side; tend to get a bit... Hungry. And little wonder, at the rate they're regrowing those flagella!

Ahem. Excuse me. How can we help you?

**Condition** (this text is used if):

- Country flag *"salvager_enclave_has_scrapped_organic"* is set
- **None of these:**
  - Is Hostile: Event Target:Salvager Enclave Country
  - Is homicidal

## Description variant 4 of 4

Hmm, we've met your ilk before...

We have nothing to say to you, nor any services to offer. Kindly be on your way.

**Condition** (this text is used if):

- Is Hostile: Event Target:Salvager Enclave Country OR Is homicidal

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

## Triggered By (8)

Events that fire this event:

- [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md) - via its own effects (not a specific option)
- [`enclave.304`](https://www.stnewhorizons.org/ai/events/enclave.304.md) - via its own effects (not a specific option)
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.310.md) (`enclave.310`) - via option 1 "Good to know. About your other services..."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.320.md) (`enclave.320`) - via option 1 "Good to know. About your other services..."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.330.md) (`enclave.330`) - via option 1 "Good to know. About your other services...", option 3 "We cannot afford that."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.335.md) (`enclave.335`) - via option 1 "Good to know. About your other services...", option 3 "We cannot afford that."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.340.md) (`enclave.340`) - via option 1 "Good to know. About your other services...", option 3 "We cannot afford that."
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.345.md) (`enclave.345`) - via option 1 "Good to know. About your other services...", option 3 "We cannot afford that."

## Triggers (5)

Events this event fires:

- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.310.md) (`enclave.310`) - from option 1
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.320.md) (`enclave.320`) - from option 2
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.330.md) (`enclave.330`) - from option 3
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.340.md) (`enclave.340`) - from option 4
- [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.345.md) (`enclave.345`) - from option 5

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md)
- depth 1: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`) <- **this event**

## Flags set by this event

`salvager_enclave_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
