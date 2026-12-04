# Available Starship designs

- **Type:** Event
- **ID:** `STH_shipyards.33`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.33](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.33)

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

## Options (5)

1. Gral-Class Cruiser.
2. Talas-Class Cruiser.
3. T'Pol-Class Cruiser.
4. Back.
5. Goodbye.

## Option 1 of 5: Gral-Class Cruiser.

Button text key: `STH_shipyards.30.l`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_light_cruiser_gral"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 700
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 200
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 10
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 30
  - **Resource Stockpile Compare:**
    - Resource: Tallonian Crystal
    - Value: at least 2

### Shows if

The option is only shown if:

- Has researched **Gral-Class Tellarite Cruiser**

### Effects

- Custom Gui: STH Green Option
- Small Fixed Kemocite Reward: **yes**
- Trigger event [STH_shipyards.511](https://www.stnewhorizons.org/ai/events/STH_shipyards.511.md) after 360 days
- **Sth Advanced Shipyard Begin Construction:**
  - +361 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.511.md) (`STH_shipyards.511`)

## Option 2 of 5: Talas-Class Cruiser.

Button text key: `STH_shipyards.30.m`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_light_cruiser_talas"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 700
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 200
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 10
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 30
  - **Resource Stockpile Compare:**
    - Resource: Tallonian Crystal
    - Value: at least 2

### Shows if

The option is only shown if:

- Has researched **Talas-Class Andorian Cruiser**

### Effects

- Custom Gui: STH Green Option
- Small Fixed Kemocite Reward: **yes**
- Trigger event [STH_shipyards.512](https://www.stnewhorizons.org/ai/events/STH_shipyards.512.md) after 360 days
- **Sth Advanced Shipyard Begin Construction:**
  - +361 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.512.md) (`STH_shipyards.512`)

## Option 3 of 5: T'Pol-Class Cruiser.

Button text key: `STH_shipyards.30.n`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_light_cruiser_t_pol"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 678
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 180
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 114
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 10
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 30
  - **Resource Stockpile Compare:**
    - Resource: Tallonian Crystal
    - Value: at least 2

### Shows if

The option is only shown if:

- Has researched **T'Pol-Class Vulcan Cruiser**

### Effects

- Custom Gui: STH Green Option
- Small Fixed Kemocite Reward: **yes**
- Trigger event [STH_shipyards.513](https://www.stnewhorizons.org/ai/events/STH_shipyards.513.md) after 360 days
- **Sth Advanced Shipyard Begin Construction:**
  - +361 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.513.md) (`STH_shipyards.513`)

## Option 4 of 5: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.30](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)

## Option 5 of 5: Goodbye.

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

## Triggered By (1)

Events that fire this event:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`) - via option 8 "Next"

## Triggers (4)

Events this event fires:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`) - from option 4
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.511.md) (`STH_shipyards.511`) - from option 1
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.512.md) (`STH_shipyards.512`) - from option 2
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.513.md) (`STH_shipyards.513`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.33.md) (`STH_shipyards.33`) <- **this event**

## Flags set by this event

`naval_shipyards_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
