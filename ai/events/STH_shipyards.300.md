# Available Starship designs

- **Type:** Event
- **ID:** `STH_shipyards.300`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.300](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.300)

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

## Options (6)

1. Section 31 NCIA Class.
2. Kaplan F17 Speed Freighter.
3. Kumari Class.
4. Raven-Class Science Vessel.
5. Back.
6. Goodbye.

## Option 1 of 6: Section 31 NCIA Class.

Button text key: `STH_shipyards.300.ncia`

### Requires

The option can only be picked if:

- **The owner:**
  - Country flag *"modin_class_unlocked"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1031
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 31
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 70
  - **Resource Stockpile Compare:**
    - Resource: Trellium-D
    - Value: at least 5
- **Not:** Country flag *"naval_shipyards_constructing"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.301](https://www.stnewhorizons.org/ai/events/STH_shipyards.301.md) after 169 days
- Gain Trellium-D -5, Trained Officers -31, Dilithium -70, Alloys -1031
- **Sth Advanced Shipyard Begin Construction:**
  - +170 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.301.md) (`STH_shipyards.301`)

## Option 2 of 6: Kaplan F17 Speed Freighter.

Button text key: `STH_shipyards.300.kap`

### Requires

The option can only be picked if:

- **The owner:**
  - Country flag *"la_sirena_unlocked"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1000
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 50
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 70
  - **Resource Stockpile Compare:**
    - Resource: Trellium-D
    - Value: at least 15
- **Not:** Country flag *"naval_shipyards_constructing"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.303](https://www.stnewhorizons.org/ai/events/STH_shipyards.303.md) after 360 days
- Gain Trellium-D -15, Dilithium -70, Trained Officers -50, Alloys -1000
- **Sth Advanced Shipyard Begin Construction:**
  - +361 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.303.md) (`STH_shipyards.303`)

## Option 3 of 6: Kumari Class.

Button text key: `STH_shipyards.300.kumari`

### Requires

The option can only be picked if:

- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"andorian_empire"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 900
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 50
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 30
  - **Resource Stockpile Compare:**
    - Resource: Trellium-D
    - Value: at least 15
- **Not:** Country flag *"naval_shipyards_constructing"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.304](https://www.stnewhorizons.org/ai/events/STH_shipyards.304.md) after 300 days
- Gain Trellium-D -15, Dilithium -30, Trained Officers -50, Alloys -900
- **Sth Advanced Shipyard Begin Construction:**
  - +301 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.304.md) (`STH_shipyards.304`)

## Option 4 of 6: Raven-Class Science Vessel.

Button text key: `STH_shipyards.300.rav`

### Requires

The option can only be picked if:

- **The owner:**
  - Country flag *"civ_raven_buildable"* is set
  - **Not:** Country flag *"naval_shipyards_constructing"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 500
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 20
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 10
  - **Resource Stockpile Compare:**
    - Resource: Trellium-D
    - Value: at least 12

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"civ_raven_buildable"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.305](https://www.stnewhorizons.org/ai/events/STH_shipyards.305.md) after 180 days
- Gain Trellium-D -15, Dilithium -30, Trained Officers -50, Alloys -900
- **Sth Advanced Shipyard Begin Construction:**
  - +181 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.305.md) (`STH_shipyards.305`)

## Option 5 of 6: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.10](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)

## Option 6 of 6: Goodbye.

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

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - via option 5 "Display Available Civilian Designs."

## Triggers (5)

Events this event fires:

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - from option 5
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.301.md) (`STH_shipyards.301`) - from option 1
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.303.md) (`STH_shipyards.303`) - from option 2
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.304.md) (`STH_shipyards.304`) - from option 3
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.305.md) (`STH_shipyards.305`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.300.md) (`STH_shipyards.300`) <- **this event**

## Flags set by this event

`naval_shipyards_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
