# Available Starship designs

- **Type:** Event
- **ID:** `STH_shipyards.30`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.30](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Available Starship designs (text key `STH_shipyards.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `utopia_planitia_room` ([image](https://www.stnewhorizons.org/pictures/utopia_planitia_room.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The following starship variants have been passed to the ASDB are are ready to be commissioned.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_shipyards_diplomacy_engaged"*

## Options (10)

1. USS Shenzhou NCC-1227.
2. USS Discovery NCC-1031.
3. USS Discovery NCC-1031.
4. USS Farragut NCC-1647.
5. USS Ares NCC-1650.
6. USS Excelsior NCC-2000.
7. USS Titan NCC-1777.
8. Next
9. Back.
10. Goodbye.

## Option 1 of 10: USS Shenzhou NCC-1227.

Button text key: `STH_shipyards.30.a`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_mmv_walker"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1000
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 550
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 200
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 10

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Advanced Prototype**
- **Not:** Country flag *"shenzhou_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1000, Trained Officers -550, Dilithium -200, Topaline -10
- Trigger event [STH_shipyards.501](https://www.stnewhorizons.org/ai/events/STH_shipyards.501.md) after 330 days
- Set country flag *"shenzhou_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +331 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.501.md) (`STH_shipyards.501`)

### Flags set

`shenzhou_comissioned`

## Option 2 of 10: USS Discovery NCC-1031.

Button text key: `STH_shipyards.30.b`

### Requires

The option can only be picked if:

- **Not:** Country flag *"discovery_comissioned"* is set
- Years passed: more than 95
- **The owner:**
  - **Not:** Country flag *"drydock_fed_advanced_cruiser_crossfield"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 5
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 4

### Shows if

The option is only shown if:

- Has researched **Advanced Cruiser Blueprints**
- **None of these:**
  - Country flag *"discovery_comissioned"* is set
  - Country flag *"terran_empire"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1400, Trained Officers -300, Dilithium -300, Topaline -5, Kemocite -4
- Trigger event [STH_federation_story.701](https://www.stnewhorizons.org/ai/events/STH_federation_story.701.md) after 360 days
- Set country flag *"discovery_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +361 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.701.md) (`STH_federation_story.701`)

### Flags set

`discovery_comissioned`

## Option 3 of 10: USS Discovery NCC-1031.

Button text key: `STH_shipyards.30.b`

### Requires

The option can only be picked if:

- **Not:** Country flag *"discovery_comissioned"* is set
- **The owner:**
  - **Not:** Country flag *"drydock_fed_advanced_cruiser_crossfield"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 5
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 4

### Shows if

The option is only shown if:

- Has researched **Advanced Cruiser Blueprints**
- **Not:** Country flag *"discovery_comissioned"* is set
- Country flag *"terran_empire"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.520](https://www.stnewhorizons.org/ai/events/STH_shipyards.520.md) after 360 days (random delay up to 10 days)
- Gain Alloys -1400, Trained Officers -300, Dilithium -300, Topaline -5, Kemocite -4
- Set country flag *"discovery_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +361 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.520.md) (`STH_shipyards.520`)

### Flags set

`discovery_comissioned`

## Option 4 of 10: USS Farragut NCC-1647.

Button text key: `STH_shipyards.30.farr`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_mmv_farragut"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 800
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 150
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 10

### Shows if

The option is only shown if:

- Has researched **A Quality of Mercy**
- **Not:** Country flag *"farragut_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -800, Trained Officers -300, Dilithium -150, Topaline -10
- Trigger event [STH_shipyards.526](https://www.stnewhorizons.org/ai/events/STH_shipyards.526.md) after 330 days
- Set country flag *"farragut_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +331 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.526.md) (`STH_shipyards.526`)

### Flags set

`farragut_comissioned`

## Option 5 of 10: USS Ares NCC-1650.

Button text key: `STH_shipyards.30.c`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_heavy_cruiser_ares"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 5
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 4

### Shows if

The option is only shown if:

- Has researched **Ares Project**
- **Not:** Country flag *"ares_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1400, Trained Officers -300, Dilithium -300, Topaline -5, Kemocite -4
- Trigger event [STH_shipyards.503](https://www.stnewhorizons.org/ai/events/STH_shipyards.503.md) after 310 days
- Set country flag *"ares_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +311 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.503.md) (`STH_shipyards.503`)

### Flags set

`ares_comissioned`

## Option 6 of 10: USS Excelsior NCC-2000.

Button text key: `STH_shipyards.30.d`

### Requires

The option can only be picked if:

- Has Tng Era Scenario: **no**
- **The owner:**
  - **Not:** Country flag *"drydock_fed_advanced_cruiser_excelsior"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 5
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 4

### Shows if

The option is only shown if:

- Has researched **The Grand Experiment**
- **Not:** Country flag *"excelsior_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1400, Trained Officers -300, Dilithium -300, Topaline -5, Kemocite -4
- Trigger event [STH_shipyards.504](https://www.stnewhorizons.org/ai/events/STH_shipyards.504.md) after 330 days
- Set country flag *"excelsior_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +331 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.504.md) (`STH_shipyards.504`)

### Flags set

`excelsior_comissioned`

## Option 7 of 10: USS Titan NCC-1777.

Button text key: `STH_shipyards.30.titan1`

### Requires

The option can only be picked if:

- Has Tng Era Scenario: **no**
- **The owner:**
  - **Not:** Country flag *"drydock_fed_heavy_cruiser_shangri_la"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1000
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 220
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 120
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 5
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 4

### Shows if

The option is only shown if:

- Has researched **Krause Inspired Design Aesthetics**
- Country flag *"united_federation_of_planets"* is set
- **Not:** Country flag *"titan1_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1000, Trained Officers -220, Dilithium -120, Topaline -5, Kemocite -4
- Trigger event [STH_shipyards.528](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) after 210 days
- Set country flag *"titan1_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +211 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)

### Flags set

`titan1_comissioned`

## Option 8 of 10: Next

Button text key: `NEXT`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.33](https://www.stnewhorizons.org/ai/events/STH_shipyards.33.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.33.md) (`STH_shipyards.33`)

## Option 9 of 10: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.29](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)

## Option 10 of 10: Goodbye.

Button text key: `STH_naval_museum.1001.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"utopia_leader"* is set
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (2)

Events that fire this event:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`) - via option 2 "2150-2290 Era Ships."
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.33.md) (`STH_shipyards.33`) - via option 4 "Back."

## Triggers (9)

Events this event fires:

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.701.md) (`STH_federation_story.701`) - from option 2
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`) - from option 9
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.33.md) (`STH_shipyards.33`) - from option 8
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.501.md) (`STH_shipyards.501`) - from option 1
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.503.md) (`STH_shipyards.503`) - from option 5
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.504.md) (`STH_shipyards.504`) - from option 6
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.520.md) (`STH_shipyards.520`) - from option 3
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.526.md) (`STH_shipyards.526`) - from option 4
- [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`) - from option 7

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`) <- **this event**

## Flags set by this event

`ares_comissioned`, `discovery_comissioned`, `excelsior_comissioned`, `farragut_comissioned`, `naval_shipyards_diplomacy_engaged`, `shenzhou_comissioned`, `titan1_comissioned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
