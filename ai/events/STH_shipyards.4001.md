# Available Starship designs

- **Type:** Event
- **ID:** `STH_shipyards.4001`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.4001](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.4001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Available Starship designs (text key `STH_shipyards.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_bridge_room` ([image](https://www.stnewhorizons.org/pictures/klingon_bridge_room.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The following starship variants have been passed to the ASDB are are ready to be commissioned.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_shipyards_diplomacy_engaged"*

## Options (8)

1. IKS Bortas (2150s).
2. IKS Krim.
3. IKS Somraw.
4. IKS Amar.
5. IKS Devisor.
6. IKS Klothos.
7. Back.
8. Goodbye.

## Option 1 of 8: IKS Bortas (2150s).

Button text key: `STH_shipyards.4000.bor1`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_kdf_raptor_d5"* is set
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

- Has researched **The D5 Project**
- **Not:** Country flag *"bortas_1_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -400, Trained Officers -100, Dilithium -35
- Trigger event [STH_shipyards.4100](https://www.stnewhorizons.org/ai/events/STH_shipyards.4100.md) after 200 days
- Set country flag *"bortas_1_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +201 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4100.md) (`STH_shipyards.4100`)

### Flags set

`bortas_1_comissioned`

## Option 2 of 8: IKS Krim.

Button text key: `STH_shipyards.4000.krim`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_kdf_bop_borghel"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 220
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 11
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 17

### Shows if

The option is only shown if:

- Has researched **Borghel-Class Bird-of-Prey**
- **Not:** Country flag *"krim_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -220, Trained Officers -11, Dilithium -17
- Trigger event [STH_shipyards.4102](https://www.stnewhorizons.org/ai/events/STH_shipyards.4102.md) after 100 days
- Set country flag *"krim_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +101 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4102.md) (`STH_shipyards.4102`)

### Flags set

`krim_comissioned`

## Option 3 of 8: IKS Somraw.

Button text key: `STH_shipyards.4000.som`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_kdf_raptor_d5"* is set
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

- Has researched **The D5 Project**
- **Not:** Country flag *"somraw_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -400, Trained Officers -100, Dilithium -25
- Trigger event [STH_shipyards.4103](https://www.stnewhorizons.org/ai/events/STH_shipyards.4103.md) after 200 days
- Set country flag *"somraw_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +201 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4103.md) (`STH_shipyards.4103`)

### Flags set

`somraw_comissioned`

## Option 4 of 8: IKS Amar.

Button text key: `STH_shipyards.4000.amar`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_kdf_battlecruiser_d7"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 440
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 200
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 35

### Shows if

The option is only shown if:

- Has researched **Battlecruiser Blueprints**
- **Not:** Country flag *"amar_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -440, Trained Officers -200, Dilithium -35
- Trigger event [STH_shipyards.4104](https://www.stnewhorizons.org/ai/events/STH_shipyards.4104.md) after 450 days
- Set country flag *"amar_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +451 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4104.md) (`STH_shipyards.4104`)

### Flags set

`amar_comissioned`

## Option 5 of 8: IKS Devisor.

Button text key: `STH_shipyards.4000.dev`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_kdf_battlecruiser_d7"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 440
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 200
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 35

### Shows if

The option is only shown if:

- Has researched **Battlecruiser Blueprints**
- **Not:** Country flag *"devisor_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -440, Trained Officers -200, Dilithium -35
- Trigger event [STH_shipyards.4105](https://www.stnewhorizons.org/ai/events/STH_shipyards.4105.md) after 450 days
- Set country flag *"devisor_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +451 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4105.md) (`STH_shipyards.4105`)

### Flags set

`devisor_comissioned`

## Option 6 of 8: IKS Klothos.

Button text key: `STH_shipyards.4000.klo`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_kdf_battlecruiser_d7"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 440
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 200
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 35

### Shows if

The option is only shown if:

- Has researched **Battlecruiser Blueprints**
- **Not:** Country flag *"klothos_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -440, Trained Officers -200, Dilithium -35
- Trigger event [STH_shipyards.4106](https://www.stnewhorizons.org/ai/events/STH_shipyards.4106.md) after 450 days
- Set country flag *"klothos_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +451 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4106.md) (`STH_shipyards.4106`)

### Flags set

`klothos_comissioned`

## Option 7 of 8: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.4000](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md) (`STH_shipyards.4000`)

## Option 8 of 8: Goodbye.

Button text key: `STH_naval_museum.1001.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

## Triggered By (1)

Events that fire this event:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md) (`STH_shipyards.4000`) - via option 1 "2150-2290 Era Ships."

## Triggers (7)

Events this event fires:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md) (`STH_shipyards.4000`) - from option 7
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4100.md) (`STH_shipyards.4100`) - from option 1
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4102.md) (`STH_shipyards.4102`) - from option 2
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4103.md) (`STH_shipyards.4103`) - from option 3
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4104.md) (`STH_shipyards.4104`) - from option 4
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4105.md) (`STH_shipyards.4105`) - from option 5
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4106.md) (`STH_shipyards.4106`) - from option 6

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
- depth 9: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md) (`STH_shipyards.4000`)
- depth 10: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4001.md) (`STH_shipyards.4001`) <- **this event**

## Flags set by this event

`amar_comissioned`, `bortas_1_comissioned`, `devisor_comissioned`, `klothos_comissioned`, `krim_comissioned`, `naval_shipyards_diplomacy_engaged`, `somraw_comissioned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
