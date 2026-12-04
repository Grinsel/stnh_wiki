# Available Starship designs

- **Type:** Event
- **ID:** `STH_shipyards.5001`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.5001](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.5001)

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

1. Talvath.
2. Arrenhe.
3. Pontilus.
4. Back.
5. Goodbye.

## Option 1 of 5: Talvath.

Button text key: `STH_shipyards.5000.tal`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_rom_interceptor_tvaro"* is set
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

- Has researched **Interceptor Blueprints**
- **Not:** Country flag *"talvath_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -400, Trained Officers -100, Dilithium -35
- Trigger event [STH_shipyards.5100](https://www.stnewhorizons.org/ai/events/STH_shipyards.5100.md) after 200 days
- Set country flag *"talvath_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +201 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.5100.md) (`STH_shipyards.5100`)

### Flags set

`talvath_comissioned`

## Option 2 of 5: Arrenhe.

Button text key: `STH_shipyards.5000.arr`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_rom_interceptor_arrenhe"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 150
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 10
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 22

### Shows if

The option is only shown if:

- Has researched **Interceptor Blueprints**
- **Not:** Country flag *"arrenhe_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -150, Trained Officers -10, Dilithium -22
- Trigger event [STH_shipyards.5101](https://www.stnewhorizons.org/ai/events/STH_shipyards.5101.md) after 100 days
- Set country flag *"arrenhe_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +101 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.5101.md) (`STH_shipyards.5101`)

### Flags set

`arrenhe_comissioned`

## Option 3 of 5: Pontilus.

Button text key: `STH_shipyards.5000.pp`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_rom_interceptor_tliss"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 25

### Shows if

The option is only shown if:

- Has researched **Advanced Interceptor Prototype**
- **Not:** Country flag *"ppontilus_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -400, Trained Officers -100, Dilithium -25
- Trigger event [STH_shipyards.5103](https://www.stnewhorizons.org/ai/events/STH_shipyards.5103.md) after 200 days
- Set country flag *"ppontilus_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +201 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.5103.md) (`STH_shipyards.5103`)

### Flags set

`ppontilus_comissioned`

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

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.5000.md) (`STH_shipyards.5000`) - via option 1 "2150-2290 Era Ships."

## Triggers (4)

Events this event fires:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.5000.md) (`STH_shipyards.5000`) - from option 4
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.5100.md) (`STH_shipyards.5100`) - from option 1
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.5101.md) (`STH_shipyards.5101`) - from option 2
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.5103.md) (`STH_shipyards.5103`) - from option 3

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
- depth 10: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.5001.md) (`STH_shipyards.5001`) <- **this event**

## Flags set by this event

`arrenhe_comissioned`, `naval_shipyards_diplomacy_engaged`, `ppontilus_comissioned`, `talvath_comissioned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
