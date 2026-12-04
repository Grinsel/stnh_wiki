# Starfleet Science and Engineering

- **Type:** Event
- **ID:** `STH_science.200`
- **Listed in:** [Events > STH_science](https://www.stnewhorizons.org/ai/events/groups/sth-science.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.200](https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_science` (faction: generic, category: misc, 29 events)
- **Title:** Starfleet Science and Engineering (text key `STH_science.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `jstation_room` ([image](https://www.stnewhorizons.org/pictures/jstation_room.webp))
- **Source file:** `STH_naval_science_events.txt`

## Description

This department is responsible for transferring scientists that are currently working at our orbital facility into the fleet to serve on the front lines. Scientists are only available to transfer for a short period of time before they become indispensable to the projects they are engaged in.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_science_diplomacy_engaged"*

## Options (9)

1. Transfer Arik Soong.
2. Transfer Dr Julian Bashir.
3. Transfer Ira Graves.
4. Transfer Dr Paul Manheim.
5. Transfer Dr Lewis Zimmerman.
6. Transfer Erin Hansen.
7. Transfer Kiri-Kin-Tha.
8. Transfer Melora Pazlar.
9. Back.

## Option 1 of 9: Transfer Arik Soong.

Button text key: `STH_science.200.asoong`

### Shows if

The option is only shown if:

- Is Tng Era: **no**
- **Not:** Country flag *"has_leader_ariksoong"* is set
- **For any owned leader where:**
  - **Not:** Leader flag *"ariksoong"* is set
- Years passed: more than 45
- Years passed: fewer than 55

### Effects

- Trigger event [STH_science.214](https://www.stnewhorizons.org/ai/events/STH_science.214.md) after 3 days
- Set country flag *"naval_science_researching"* (30 days)

### Triggers events

- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.214.md) (`STH_science.214`)

### Flags set

`naval_science_researching`

## Option 2 of 9: Transfer Dr Julian Bashir.

Button text key: `STH_science.200.bashir`

### Shows if

The option is only shown if:

- **Not:** Country flag *"has_julianbashir"* is set
- **For any owned leader where:**
  - **Not:** Leader flag *"julianbashir"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 212
    - Years passed: fewer than 235
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 64
    - Years passed: fewer than 80

### Effects

- Trigger event [STH_science.210](https://www.stnewhorizons.org/ai/events/STH_science.210.md) after 3 days
- Set country flag *"naval_science_researching"* (30 days)

### Triggers events

- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.210.md) (`STH_science.210`)

### Flags set

`naval_science_researching`

## Option 3 of 9: Transfer Ira Graves.

Button text key: `STH_science.200.graves`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - **Not:** Leader flag *"iraGraves"* is set
- Is Tng Era: **no**
- Years passed: more than 180
- Years passed: fewer than 185

### Effects

- Trigger event [STH_science.212](https://www.stnewhorizons.org/ai/events/STH_science.212.md) after 3 days
- Set country flag *"naval_science_researching"* (30 days)

### Triggers events

- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.212.md) (`STH_science.212`)

### Flags set

`naval_science_researching`

## Option 4 of 9: Transfer Dr Paul Manheim.

Button text key: `STH_science.200.manheim`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - **Not:** Leader flag *"paulmanheim"* is set
- **Not:** Country flag *"paulmanheim_recruited"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 150
    - Years passed: fewer than 175
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 20
    - Years passed: fewer than 30

### Effects

- Trigger event [STH_science.213](https://www.stnewhorizons.org/ai/events/STH_science.213.md) after 3 days
- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"paulmanheim_recruited"*

### Triggers events

- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.213.md) (`STH_science.213`)

### Flags set

`naval_science_researching`, `paulmanheim_recruited`

## Option 5 of 9: Transfer Dr Lewis Zimmerman.

Button text key: `STH_science.200.zim`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - **Not:** Leader flag *"zimmerman"* is set
- **None of these:**
  - Country flag *"zimmerman_recruited"* is set
  - Country flag *"zimmerman_spawned"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 190
    - Years passed: fewer than 195
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 56
    - Years passed: fewer than 70

### Effects

- Trigger event [STH_science.215](https://www.stnewhorizons.org/ai/events/STH_science.215.md) after 3 days
- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"zimmerman_recruited"*
- Set country flag *"has_country_flag"*

### Triggers events

- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.215.md) (`STH_science.215`)

### Flags set

`has_country_flag`, `naval_science_researching`, `zimmerman_recruited`

## Option 6 of 9: Transfer Erin Hansen.

Button text key: `STH_science.200.ehansen`

### Shows if

The option is only shown if:

- **Not:** Country flag *"erinhansen_recruited"* is set
- Has researched **Galaxy Project Design Principles**
- **For any owned leader where:**
  - **Not:** Leader flag *"erinhansen"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 180
    - Years passed: fewer than 220
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 48
    - Years passed: fewer than 58

### Effects

- Trigger event [STH_science.216](https://www.stnewhorizons.org/ai/events/STH_science.216.md) after 3 days
- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"erinhansen_recruited"*

### Triggers events

- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.216.md) (`STH_science.216`)

### Flags set

`erinhansen_recruited`, `naval_science_researching`

## Option 7 of 9: Transfer Kiri-Kin-Tha.

Button text key: `STH_science.200.kiri`

### Shows if

The option is only shown if:

- Is Any Starfleet Empire: **yes**
- **Any Owned Pop Species:**
  - Species class is **Humanoid**
- **Not:** Country flag *"kirikintha"* is set
- **For any owned leader where:**
  - **Not:** Leader flag *"kirikintha"* is set
- Is Tng Era: **no**
- Years passed: more than 70
- Years passed: fewer than 100

### Effects

- Trigger event [STH_science.217](https://www.stnewhorizons.org/ai/events/STH_science.217.md) after 3 days
- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"kirikintha"*

### Triggers events

- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.217.md) (`STH_science.217`)

### Flags set

`kirikintha`, `naval_science_researching`

## Option 8 of 9: Transfer Melora Pazlar.

Button text key: `STH_science.200.paz`

### Shows if

The option is only shown if:

- Is Any Starfleet Empire: **yes**
- **Any Owned Pop Species:**
  - Species class is **Humanoid**
- **Not:** Country flag *"has_melorapazlar"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 220
    - Years passed: fewer than 245
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 68
    - Years passed: fewer than 88

### Effects

- Trigger event [STH_science.218](https://www.stnewhorizons.org/ai/events/STH_science.218.md) after 3 days
- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"has_melorapazlar"*

### Triggers events

- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.218.md) (`STH_science.218`)

### Flags set

`has_melorapazlar`, `naval_science_researching`

## Option 9 of 9: Back.

Button text key: `STH_science.10.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_science.10](https://www.stnewhorizons.org/ai/events/STH_science.10.md)
  - Remove country flag *"naval_science_diplomacy_engaged"*

### Triggers events

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"naval_science_diplomacy_engaged"*

## Triggered By (1)

Events that fire this event:

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`) - via option 6 "Recruit Scientists from the Science Division."

## Triggers (9)

Events this event fires:

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`) - from option 9
- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.210.md) (`STH_science.210`) - from option 2
- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.212.md) (`STH_science.212`) - from option 3
- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.213.md) (`STH_science.213`) - from option 4
- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.214.md) (`STH_science.214`) - from option 1
- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.215.md) (`STH_science.215`) - from option 5
- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.216.md) (`STH_science.216`) - from option 6
- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.217.md) (`STH_science.217`) - from option 7
- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_science.218.md) (`STH_science.218`) - from option 8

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
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`)
- depth 10: [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.200.md) (`STH_science.200`) <- **this event**

## Flags set by this event

`erinhansen_recruited`, `has_country_flag`, `has_melorapazlar`, `kirikintha`, `naval_science_diplomacy_engaged`, `naval_science_researching`, `paulmanheim_recruited`, `zimmerman_recruited`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
