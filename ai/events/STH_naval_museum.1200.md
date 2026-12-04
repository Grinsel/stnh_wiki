# Praetorian Naval Museum

- **Type:** Event
- **ID:** `STH_naval_museum.1200`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1200](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Praetorian Naval Museum (text key `STH_naval_museum.1200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_museum_room` ([image](https://www.stnewhorizons.org/pictures/romulan_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

Jolan Tru, \[Root.GetRulerTitle\] \[Root.GetRulerName\]. My name is \[naval_museum_administrator.GetName\] and I am the curator of this facility.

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

## Options (10)

1. The 'Praetorian Naval Museum'?
2. Show Birds of Prey.
3. Show Interceptors.
4. Show Warbirds.
5. Show Starbirds.
6. Mothball a Fleet.
7. Reactive a Mothballed Fleet.
8. Convert Fleet to Historical Museum.
9. Show Battleships.
10. Goodbye.

## Option 1 of 10: The 'Praetorian Naval Museum'?

Button text key: `STH_naval_museum.1200.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Yes, we are staffed by former soldiers dedicated to the preservation of Romulan military history. Our responsibility is to ensure that all have access to our shared legacy. In practical terms, we also facilitate the return of older vessels to active service, though this process can prove costly.
- Custom Gui: Enclave Curator Option

## Option 2 of 10: Show Birds of Prey.

Button text key: `STH_naval_museum.1200.b`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - Has researched **Rea Class Bird-of-Prey**

### Shows if

The option is only shown if:

- **Hidden Trigger:**
  - *Always*

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1201](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`)

## Option 3 of 10: Show Interceptors.

Button text key: `STH_naval_museum.1200.c`

### Shows if

The option is only shown if:

- *Always*

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1202](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1202.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1202.md) (`STH_naval_museum.1202`)

## Option 4 of 10: Show Warbirds.

Button text key: `STH_naval_museum.1200.d`

### Shows if

The option is only shown if:

- *Always*

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1203](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`)

## Option 5 of 10: Show Starbirds.

Button text key: `STH_naval_museum.1200.e`

### Shows if

The option is only shown if:

- *Always*

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1204](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`)

## Option 6 of 10: Mothball a Fleet.

Button text key: `STH_naval_museum.1000.n`

### Requires

The option can only be picked if:

- Years passed: more than 30
- **Not:** Country flag *"fleet_mothball_cooldown"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5050](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5050.md)

### Triggers events

- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5050.md) (`STH_naval_museum.5050`)

## Option 7 of 10: Reactive a Mothballed Fleet.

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
  - Trigger event [STH_naval_museum.5053](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5053.md)

### Triggers events

- [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5053.md) (`STH_naval_museum.5053`)

## Option 8 of 10: Convert Fleet to Historical Museum.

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

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5060](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5060.md)

### Triggers events

- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5060.md) (`STH_naval_museum.5060`)

## Option 9 of 10: Show Battleships.

Button text key: `STH_naval_museum.1200.g`

### Requires

The option can only be picked if:

- Has researched **Battleship Blueprints**

### Shows if

The option is only shown if:

- *Always*

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1205](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`)

## Option 10 of 10: Goodbye.

Button text key: `STH_naval_museum.1200.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (11)

Events that fire this event:

- [`STH_naval_museum.1`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1.md) - via its own effects (not a specific option)
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`) - via option 11 "Back."
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1202.md) (`STH_naval_museum.1202`) - via option 11 "Back."
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`) - via option 11 "Back."
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`) - via option 9 "Back."
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`) - via option 9 "Back."
- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5050.md) (`STH_naval_museum.5050`) - via option 8 "Back."
- [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5053.md) (`STH_naval_museum.5053`) - via option 6 "Back."
- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5060.md) (`STH_naval_museum.5060`) - via option 6 "Back."
- [Museum Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5061.md) (`STH_naval_museum.5061`) - via option 5 "Back."
- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 9 "Romulan Navy Museum Menu."

## Triggers (8)

Events this event fires:

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1201.md) (`STH_naval_museum.1201`) - from option 2
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1202.md) (`STH_naval_museum.1202`) - from option 3
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1203.md) (`STH_naval_museum.1203`) - from option 4
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1204.md) (`STH_naval_museum.1204`) - from option 5
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1205.md) (`STH_naval_museum.1205`) - from option 9
- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5050.md) (`STH_naval_museum.5050`) - from option 6
- [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5053.md) (`STH_naval_museum.5053`) - from option 7
- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5060.md) (`STH_naval_museum.5060`) - from option 8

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
- depth 9: [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`) <- **this event**

## Flags set by this event

`naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
