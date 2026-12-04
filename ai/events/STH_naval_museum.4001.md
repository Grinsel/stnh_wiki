# wo' noH 'angweD

- **Type:** Event
- **ID:** `STH_naval_museum.4001`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.4001](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.4001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** wo' noH 'angweD (text key `STH_naval_museum.1100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_museum_room` ([image](https://www.stnewhorizons.org/pictures/klingon_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

Qapla', \[Root.GetRulerTitle\] \[Root.GetRulerName\]. My name is \[naval_museum_administrator.GetName\] and I am the curator of this facility.

How can I serve?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"naval_museum_country"*
  - **The leader:**
    - Remember this as target *"naval_museum_administrator"*

## Options (9)

1. The 'wo' noH 'angweD'?
2. Show Battlecruisers.
3. Show Warships.
4. Show Great House Ships.
5. Mothball a Fleet.
6. Reactive a Mothballed Fleet.
7. Convert Fleet to Historical Museum.
8. Back.
9. Goodbye.

## Option 1 of 9: The 'wo' noH 'angweD'?

Button text key: `STH_naval_museum.1100.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The wo' noH 'angweD is an ancient order of warrior monks, dedicated to the preservation of Klingon military history. Our responsibility is to ensure that all warriors have access to our shared legacy. In practical terms, we also facilitate the return of older vessels to active service, though this process can prove costly.
- Custom Gui: Enclave Curator Option

## Option 2 of 9: Show Battlecruisers.

Button text key: `STH_naval_museum.1100.e`

### Requires

The option can only be picked if:

- Has researched **Battlecruiser Blueprints**

### Shows if

The option is only shown if:

- *Always*

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1104](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1104.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1104.md) (`STH_naval_museum.1104`)

## Option 3 of 9: Show Warships.

Button text key: `STH_naval_museum.1100.f`

### Requires

The option can only be picked if:

- Has researched **The Negh'Var Project**

### Shows if

The option is only shown if:

- *Always*

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1105](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md) (`STH_naval_museum.1105`)

## Option 4 of 9: Show Great House Ships.

Button text key: `STH_naval_museum.1100.h`

### Requires

The option can only be picked if:

- Has researched **Advanced B-Series Bird-of-Prey**

### Shows if

The option is only shown if:

- *Always*

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.4000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4000.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4000.md) (`STH_naval_museum.4000`)

## Option 5 of 9: Mothball a Fleet.

Button text key: `STH_naval_museum.1000.n`

### Requires

The option can only be picked if:

- Years passed: more than 30
- **Not:** Country flag *"fleet_mothball_cooldown"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5030](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5030.md)

### Triggers events

- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5030.md) (`STH_naval_museum.5030`)

## Option 6 of 9: Reactive a Mothballed Fleet.

Button text key: `STH_naval_museum.1000.o`

### Requires

The option can only be picked if:

- Years passed: more than 30
- **For any owned fleet where:**
  - Fleet flag *"fleet_has_been_mothballed"* is set
- **Not:** Country flag *"fleet_reactivate_cooldown"* is set
- **Not:** Is at war

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5033](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5033.md)

### Triggers events

- [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5033.md) (`STH_naval_museum.5033`)

## Option 7 of 9: Convert Fleet to Historical Museum.

Button text key: `STH_naval_museum.1000.p`

### Requires

The option can only be picked if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 100
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 30
- **For any owned fleet where:**
  - Fleet flag *"fleet_has_been_mothballed"* is set
- **Not:** Country flag *"fleet_convert_cooldown"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5040](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5040.md)

### Triggers events

- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5040.md) (`STH_naval_museum.5040`)

## Option 8 of 9: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1100](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`)

## Option 9 of 9: Goodbye.

Button text key: `STH_naval_museum.1100.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (5)

Events that fire this event:

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`) - via option 5 "Next"
- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5030.md) (`STH_naval_museum.5030`) - via option 8 "Back."
- [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5033.md) (`STH_naval_museum.5033`) - via option 6 "Back."
- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5040.md) (`STH_naval_museum.5040`) - via option 6 "Back."
- [Museum Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5041.md) (`STH_naval_museum.5041`) - via option 5 "Back."

## Triggers (7)

Events this event fires:

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`) - from option 8
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1104.md) (`STH_naval_museum.1104`) - from option 2
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md) (`STH_naval_museum.1105`) - from option 3
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4000.md) (`STH_naval_museum.4000`) - from option 4
- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5030.md) (`STH_naval_museum.5030`) - from option 5
- [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5033.md) (`STH_naval_museum.5033`) - from option 6
- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5040.md) (`STH_naval_museum.5040`) - from option 7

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
- depth 9: [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`)
- depth 10: [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`) <- **this event**

## Flags set by this event

`naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
