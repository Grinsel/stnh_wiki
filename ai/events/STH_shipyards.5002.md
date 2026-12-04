# Available Starship designs

- **Type:** Event
- **ID:** `STH_shipyards.5002`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.5002](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.5002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Available Starship designs (text key `STH_shipyards.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_museum_room` ([image](https://www.stnewhorizons.org/pictures/romulan_museum_room.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The following starship variants have been passed to the ASDB are are ready to be commissioned.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_shipyards_diplomacy_engaged"*

## Options (5)

1. Avatar of Tomed.
2. Terix.
3. Devoras.
4. Back.
5. Goodbye.

## Option 1 of 5: Avatar of Tomed.

Button text key: `STH_shipyards.5000.tomed`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_rom_battleship_pontilus"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 35

### Shows if

The option is only shown if:

- Has researched **Battleship Blueprints**
- **Not:** Country flag *"tomed_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -400, Trained Officers -100, Dilithium -35
- Trigger event [STH_shipyards.5105](https://www.stnewhorizons.org/ai/events/STH_shipyards.5105.md) after 399 days
- Set country flag *"tomed_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +400 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.5105.md) (`STH_shipyards.5105`)

### Flags set

`tomed_comissioned`

## Option 2 of 5: Terix.

Button text key: `STH_shipyards.5000.ter`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_rom_battleship_dderidex"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 35

### Shows if

The option is only shown if:

- Has researched **The D'Deridex Project**
- **Not:** Country flag *"terix_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -700, Trained Officers -100, Dilithium -35
- Trigger event [STH_shipyards.5106](https://www.stnewhorizons.org/ai/events/STH_shipyards.5106.md) after 600 days
- Set country flag *"terix_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +601 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.5106.md) (`STH_shipyards.5106`)

### Flags set

`terix_comissioned`

## Option 3 of 5: Devoras.

Button text key: `STH_shipyards.5000.dev`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_rom_battleship_dderidex"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 35

### Shows if

The option is only shown if:

- Has researched **The D'Deridex Project**
- **Not:** Country flag *"devoras_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -700, Trained Officers -100, Dilithium -35
- Trigger event [STH_shipyards.5107](https://www.stnewhorizons.org/ai/events/STH_shipyards.5107.md) after 600 days
- Set country flag *"terixdevoras_comissioned_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +601 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.5107.md) (`STH_shipyards.5107`)

### Flags set

`terixdevoras_comissioned_comissioned`

## Option 4 of 5: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.5000](https://www.stnewhorizons.org/ai/events/STH_shipyards.5000.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.5000.md) (`STH_shipyards.5000`)

## Option 5 of 5: Goodbye.

Button text key: `STH_naval_museum.1001.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

## Triggered By (1)

Events that fire this event:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.5000.md) (`STH_shipyards.5000`) - via option 2 "2290-2360 Era Ships."

## Triggers (4)

Events this event fires:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.5000.md) (`STH_shipyards.5000`) - from option 4
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.5105.md) (`STH_shipyards.5105`) - from option 1
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.5106.md) (`STH_shipyards.5106`) - from option 2
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.5107.md) (`STH_shipyards.5107`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [`STH_shipyards.1`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1.md)
- depth 9: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.5000.md) (`STH_shipyards.5000`)
- depth 10: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.5002.md) (`STH_shipyards.5002`) <- **this event**

## Flags set by this event

`naval_shipyards_diplomacy_engaged`, `terix_comissioned`, `terixdevoras_comissioned_comissioned`, `tomed_comissioned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
