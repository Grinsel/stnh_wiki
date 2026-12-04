# wo' noH 'angweD

- **Type:** Event
- **ID:** `STH_naval_museum.1100`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1100](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1100)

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

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"naval_museum_diplomacy_engaged"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"naval_museum_country"*
  - **The leader:**
    - Remember this as target *"naval_museum_administrator"*

## Options (6)

1. The 'wo' noH 'angweD'?
2. Show Birds of Prey.
3. Show Raptors.
4. Show Raiders.
5. Next
6. Goodbye.

## Option 1 of 6: The 'wo' noH 'angweD'?

Button text key: `STH_naval_museum.1100.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The wo' noH 'angweD is an ancient order of warrior monks, dedicated to the preservation of Klingon military history. Our responsibility is to ensure that all warriors have access to our shared legacy. In practical terms, we also facilitate the return of older vessels to active service, though this process can prove costly.
- Custom Gui: Enclave Curator Option

## Option 2 of 6: Show Birds of Prey.

Button text key: `STH_naval_museum.1100.b`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - Has researched **Raider Blueprints**

### Shows if

The option is only shown if:

- **Hidden Trigger:**
  - *Always*

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1101](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`)

## Option 3 of 6: Show Raptors.

Button text key: `STH_naval_museum.1100.c`

### Requires

The option can only be picked if:

- Has researched **Raptor Blueprints**

### Shows if

The option is only shown if:

- *Always*

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1102](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`)

## Option 4 of 6: Show Raiders.

Button text key: `STH_naval_museum.1100.d`

### Requires

The option can only be picked if:

- Has researched **Raider Blueprints**

### Shows if

The option is only shown if:

- *Always*

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1103](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1103.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1103.md) (`STH_naval_museum.1103`)

## Option 5 of 6: Next

Button text key: `NEXT`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.4001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`)

## Option 6 of 6: Goodbye.

Button text key: `STH_naval_museum.1100.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (9)

Events that fire this event:

- [`STH_naval_museum.1`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1.md) - via its own effects (not a specific option)
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`) - via option 11 "Back."
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`) - via option 11 "Back."
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1103.md) (`STH_naval_museum.1103`) - via option 7 "Back."
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1104.md) (`STH_naval_museum.1104`) - via option 9 "Back."
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1105.md) (`STH_naval_museum.1105`) - via option 7 "Back."
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4000.md) (`STH_naval_museum.4000`) - via option 11 "Back."
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`) - via option 8 "Back."
- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 8 "Klingon War Museum Menu."

## Triggers (4)

Events this event fires:

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1101.md) (`STH_naval_museum.1101`) - from option 2
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1102.md) (`STH_naval_museum.1102`) - from option 3
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1103.md) (`STH_naval_museum.1103`) - from option 4
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`) - from option 5

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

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
- depth 9: [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`) <- **this event**

## Flags set by this event

`naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
