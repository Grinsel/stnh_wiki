# Reclaimed Bounty

- **Type:** Event
- **ID:** `enclave.360`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.360](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.360)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** Reclaimed Bounty (text key `enclave.360.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_salvager_enclave_disassembly` ([image](https://www.stnewhorizons.org/pictures/salvager_enclave_disassembly.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

A train of cargo barges has just arrived from the \[salvager_enclave_country.GetName\], carrying a consignment of reclaimed resources.

The Salvagers enclosed a message expressing their thanks, as well as a tangible gift - some form of kinetic artwork. The way it moves within our artificial gravity fields is unnerving, and yet quite captivating.

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"salvager_enclave_scrapping_organic"* is set
  - Country flag *"salvager_scrap_bonus_engineering"* is set
  - Country flag *"salvager_scrap_bonus_physics"* is set
  - Is a Machine Empire

## Description variant 2 of 5

A train of cargo barges has just arrived from the \[salvager_enclave_country.GetName\], carrying a consignment of reclaimed resources.

The courier was relentless in expressing thanks on behalf of the Salvagers - that is, until they became transfixed by the engine housings on our own cargo tugs. This impassioned and deeply curious enthusiast had to be forcibly removed before any unloading of cargo could commence.

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"salvager_enclave_scrapping_organic"* is set
  - Country flag *"salvager_scrap_bonus_engineering"* is set
  - Country flag *"salvager_scrap_bonus_physics"* is set

## Description variant 3 of 5

A train of cargo barges has just arrived from the \[salvager_enclave_country.GetName\], carrying a consignment of reclaimed resources.

Enclosed amongst the cargo is a database of blueprints, hastily-drawn yet quite thorough in their detail. It appears to be the work of someone who was either very excited by their find, or else was studying the schematics as some form of education.

Either way, the \[salvager_enclave_country.GetName\] has presented their studies for our use, with their compliments.

**Condition** (this text is used if):

- **Not:** Country flag *"salvager_enclave_scrapping_organic"* is set
- Country flag *"salvager_scrap_bonus_engineering"* is set OR Country flag *"salvager_scrap_bonus_physics"* is set

## Description variant 4 of 5

A train of cargo barges has just arrived from the \[salvager_enclave_country.GetName\], carrying a consignment of reclaimed resources.

The courier appeared quite nervous; visibly keen to resume some other errand. This skittish \[salvager_enclave_country.GetSpeciesName\] seemed in a particular hurry to divest the food supplies we have been owed. Indeed, these morsels come to us surprisingly well-packaged - almost as though a substitution has been made somewhere...

**Condition** (this text is used if):

- Country flag *"salvager_enclave_scrapping_organic"* is set
- **None of these:**
  - Country flag *"salvager_scrap_bonus_engineering"* is set
  - Country flag *"salvager_scrap_bonus_physics"* is set

## Description variant 5 of 5

A train of cargo barges has just arrived from the \[salvager_enclave_country.GetName\], carrying a consignment of reclaimed resources.

The courier appeared quite nervous; visibly keen to resume some other errand. This skittish \[salvager_enclave_country.GetSpeciesName\] was courteous enough in handing over various blueprints they say came their way during the course of this salvage. There was, however, some apparent urgency behind their delivery of food supplies.

Indeed, there have been unconfirmed sightings of familiar-looking, spaceborne creatures in the \[salvager_enclave_system.GetName\] system of late...

**Condition** (this text is used if):

- Country flag *"salvager_enclave_scrapping_organic"* is set
- Country flag *"salvager_scrap_bonus_engineering"* is set OR Country flag *"salvager_scrap_bonus_physics"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **3:**
  - **2:**
    - Set country flag *"salvager_scrap_bonus_engineering"*
  - **1:**
    - Set country flag *"salvager_scrap_bonus_physics"*

## Options (3)

1. Excellent.
2. Excellent.
3. Excellent.

## Option 1 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"salvager_scrap_bonus_engineering"* is set
  - Country flag *"salvager_scrap_bonus_physics"* is set

### Effects

- Gain Alloys +1, Mult scrap_value_due
- **If the following is true:**
  - Country flag *"salvager_enclave_scrapping_organic"* is set
- **Then do:**
  - Gain Food +600
  - Set country flag *"salvager_enclave_has_scrapped_organic"*
  - Remove country flag *"salvager_enclave_scrapping_organic"*

### Flags set

`salvager_enclave_has_scrapped_organic`

## Option 2 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- Country flag *"salvager_scrap_bonus_engineering"* is set

### Effects

- Gain Alloys +1, Mult scrap_value_due
- **If the following is true:**
  - Country flag *"salvager_enclave_scrapping_organic"* is set
- **Then do:**
  - Gain Food +600
  - Set country flag *"salvager_enclave_has_scrapped_organic"*
  - Remove country flag *"salvager_enclave_scrapping_organic"*
- **Gain monthly resources (scaled):**
  - Resource: Engineering Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`

### Flags set

`salvager_enclave_has_scrapped_organic`

## Option 3 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- Country flag *"salvager_scrap_bonus_physics"* is set

### Effects

- Gain Alloys +1, Mult scrap_value_due
- **If the following is true:**
  - Country flag *"salvager_enclave_scrapping_organic"* is set
- **Then do:**
  - Gain Food +600
  - Set country flag *"salvager_enclave_has_scrapped_organic"*
  - Remove country flag *"salvager_enclave_scrapping_organic"*
- **Gain monthly resources (scaled):**
  - Resource: Physics Research
  - `value = 18`
  - `min = 350`
  - `max = 100000`

### Flags set

`salvager_enclave_has_scrapped_organic`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"salvager_scrap_bonus_engineering"*
  - Remove country flag *"salvager_scrap_bonus_physics"*

## Triggered By (1)

Events that fire this event:

- [`enclave.311`](https://www.stnewhorizons.org/ai/events/enclave.311.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`enclave.300`](https://www.stnewhorizons.org/ai/events/enclave.300.md)
- depth 1: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.305.md) (`enclave.305`)
- depth 2: [\[salvager_enclave_country.GetName\]](https://www.stnewhorizons.org/ai/events/enclave.310.md) (`enclave.310`)
- depth 3: [`enclave.311`](https://www.stnewhorizons.org/ai/events/enclave.311.md)
- depth 4: [Reclaimed Bounty](https://www.stnewhorizons.org/ai/events/enclave.360.md) (`enclave.360`) <- **this event**

## Flags set by this event

`salvager_enclave_has_scrapped_organic`, `salvager_scrap_bonus_engineering`, `salvager_scrap_bonus_physics`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
