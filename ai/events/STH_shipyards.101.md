# NX-Class Explorer

- **Type:** Event
- **ID:** `STH_shipyards.101`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.101](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** NX-Class Explorer (text key `STH_shipyards.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `utopia_planitia_room` ([image](https://www.stnewhorizons.org/pictures/utopia_planitia_room.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The NX class was a type of United Earth starship in Starfleet service during the mid-22nd century. The class is notable for having been the first to be constructed with the warp five engine, allowing Humanity to explore beyond neighboring star systems.

The NX class was conceived in the early 22nd century as part of the NX Project at the Warp Five Complex: a research and development site on Earth, where Henry Archer, Zefram Cochrane, and Captain W.M. Jefferies, among others, worked on the creation of the warp five engine.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"flag_ship_nx"* is set
  - **The owner:**
    - Set country flag *"nx_science_NO"* (3 days)
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"hero_ship_enterpriseNX"* is set
  - **The owner:**
    - Set country flag *"nx_military_NO"* (3 days)

## Options (3)

1. NX-02 Columbia.
2. NX-06 Endeavour.
3. Back.

## Option 1 of 3: NX-02 Columbia.

Button text key: `STH_shipyards.101.c`

### Requires

The option can only be picked if:

- **None of these:**
  - Country flag *"naval_shipyards_constructing"* is set
  - Country flag *"columbiaNX_comissioned"* is set
  - Country flag *"fed_hero_ship_nx_decom"* is set
  - **For any owned ship where:**
    - Ship flag *"hero_ship_columbiaNX"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 55

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.104](https://www.stnewhorizons.org/ai/events/STH_shipyards.104.md) after 175 days
- Gain Alloys -350, Trained Officers -80, Dilithium -45
- **Sth Advanced Shipyard Begin Construction:**
  - +176 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Set country flag *"columbiaNX_comissioned"*

### Triggers events

- [NX-02 Columbia Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.104.md) (`STH_shipyards.104`)

### Flags set

`columbiaNX_comissioned`

## Option 2 of 3: NX-06 Endeavour.

Button text key: `STH_shipyards.101.d`

### Requires

The option can only be picked if:

- Has Tng Era Scenario: **no**
- **None of these:**
  - Country flag *"naval_shipyards_constructing"* is set
  - Country flag *"endeavourNX_comissioned"* is set
  - Country flag *"fed_hero_ship_nx_decom"* is set
  - **For any owned ship where:**
    - Ship flag *"hero_ship_endeavourNX"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 55

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.103](https://www.stnewhorizons.org/ai/events/STH_shipyards.103.md) after 190 days
- Gain Alloys -400, Trained Officers -100, Dilithium -55
- **Sth Advanced Shipyard Begin Construction:**
  - +191 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Set country flag *"endeavourNX_comissioned"*

### Triggers events

- [NX-06 Endeavour Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.103.md) (`STH_shipyards.103`)

### Flags set

`endeavourNX_comissioned`

## Option 3 of 3: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_shipyards.10](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)

## Triggered By (1)

Events that fire this event:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`) - via option 1 "United Earth Era Ships."

## Triggers (3)

Events this event fires:

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - from option 3
- [NX-06 Endeavour Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.103.md) (`STH_shipyards.103`) - from option 2
- [NX-02 Columbia Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.104.md) (`STH_shipyards.104`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [NX-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.101.md) (`STH_shipyards.101`) <- **this event**

## Flags set by this event

`columbiaNX_comissioned`, `endeavourNX_comissioned`, `nx_military_NO`, `nx_science_NO`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
