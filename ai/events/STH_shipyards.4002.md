# Available Starship designs

- **Type:** Event
- **ID:** `STH_shipyards.4002`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.4002](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.4002)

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

1. IKS K'Tanco.
2. Kronos One.
3. IKS Okrona.
4. IKS Rotarran.
5. IKS Bortas (2360s).
6. IKS Ya'Vang.
7. Back.
8. Goodbye.

## Option 1 of 8: IKS K'Tanco.

Button text key: `STH_shipyards.4000.ktanco`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_kdf_battlecruiser_ktinga"* is set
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

- Has researched **Advanced Battlecruiser Prototype**
- **Not:** Country flag *"ktanco_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -400, Trained Officers -100, Dilithium -35
- Trigger event [STH_shipyards.4107](https://www.stnewhorizons.org/ai/events/STH_shipyards.4107.md) after 200 days
- Set country flag *"ktanco_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +201 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4107.md) (`STH_shipyards.4107`)

### Flags set

`ktanco_comissioned`

## Option 2 of 8: Kronos One.

Button text key: `STH_shipyards.4000.k1`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_kdf_battlecruiser_ktinga"* is set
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

- Has researched **Advanced Battlecruiser Prototype**
- **Not:** Country flag *"kronos_one_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -400, Trained Officers -100, Dilithium -35
- Trigger event [STH_shipyards.4108](https://www.stnewhorizons.org/ai/events/STH_shipyards.4108.md) after 200 days
- Set country flag *"kronos_one_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +201 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4108.md) (`STH_shipyards.4108`)

### Flags set

`kronos_one_comissioned`

## Option 3 of 8: IKS Okrona.

Button text key: `STH_shipyards.4000.klaa`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_kdf_bop_homcha"* is set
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

- Has researched **Battlecruiser Blueprints**
- **Not:** Country flag *"klaa_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -400, Trained Officers -100, Dilithium -35
- Trigger event [STH_shipyards.4109](https://www.stnewhorizons.org/ai/events/STH_shipyards.4109.md) after 200 days
- Set country flag *"klaa_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +201 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4109.md) (`STH_shipyards.4109`)

### Flags set

`klaa_comissioned`

## Option 4 of 8: IKS Rotarran.

Button text key: `STH_shipyards.4000.rot`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_kdf_bop_pagh"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 245
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 50
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 20

### Shows if

The option is only shown if:

- Has researched **The Negh'Var Project**
- **Not:** Country flag *"rotarran_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -245, Trained Officers -50, Dilithium -20
- Trigger event [STH_shipyards.4110](https://www.stnewhorizons.org/ai/events/STH_shipyards.4110.md) after 229 days
- Set country flag *"rotarran_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +230 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4110.md) (`STH_shipyards.4110`)

### Flags set

`rotarran_comissioned`

## Option 5 of 8: IKS Bortas (2360s).

Button text key: `STH_shipyards.4000.bort2`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_kdf_battlecruiser_vorcha"* is set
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

- Has researched **The Vor'Cha Project**
- **Not:** Country flag *"bortas_2_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -400, Trained Officers -100, Dilithium -35
- Trigger event [STH_shipyards.4111](https://www.stnewhorizons.org/ai/events/STH_shipyards.4111.md) after 599 days
- Set country flag *"bortas_2_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +600 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4111.md) (`STH_shipyards.4111`)

### Flags set

`bortas_2_comissioned`

## Option 6 of 8: IKS Ya'Vang.

Button text key: `STH_shipyards.4000.ya`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_kdf_battlecruiser_vorcha"* is set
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

- Has researched **The Vor'Cha Project**
- **Not:** Country flag *"yavang_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -400, Trained Officers -100, Dilithium -35
- Trigger event [STH_shipyards.4112](https://www.stnewhorizons.org/ai/events/STH_shipyards.4112.md) after 599 days
- Set country flag *"yavang_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +600 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4112.md) (`STH_shipyards.4112`)

### Flags set

`yavang_comissioned`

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

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md) (`STH_shipyards.4000`) - via option 2 "2290-2360 Era Ships."

## Triggers (7)

Events this event fires:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md) (`STH_shipyards.4000`) - from option 7
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4107.md) (`STH_shipyards.4107`) - from option 1
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4108.md) (`STH_shipyards.4108`) - from option 2
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4109.md) (`STH_shipyards.4109`) - from option 3
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4110.md) (`STH_shipyards.4110`) - from option 4
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4111.md) (`STH_shipyards.4111`) - from option 5
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.4112.md) (`STH_shipyards.4112`) - from option 6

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
- depth 10: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4002.md) (`STH_shipyards.4002`) <- **this event**

## Flags set by this event

`bortas_2_comissioned`, `klaa_comissioned`, `kronos_one_comissioned`, `ktanco_comissioned`, `naval_shipyards_diplomacy_engaged`, `rotarran_comissioned`, `yavang_comissioned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
