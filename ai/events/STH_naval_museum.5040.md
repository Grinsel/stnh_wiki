# Convert to a Museum

- **Type:** Event
- **ID:** `STH_naval_museum.5040`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5040](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5040)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Convert to a Museum (text key `STH_naval_museum.5040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_museum_room` ([image](https://www.stnewhorizons.org/pictures/klingon_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

A mothballed fleet can be converted into a museum fleet and dispatched into the orbit of one of our colonies. A museum fleet can provide the colony with a big boost in popularity, as history fans flock in to view a piece of our glorious conquests.

Once the fleet is converted into a museum it can no longer serve as an active part of fleet operations. n

Dev Note: Make sure you rename the fleet you plan to reactive to help identify it from the list.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"naval_museum_country"*
  - **The leader:**
    - Remember this as target *"naval_museum_administrator"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"fleet_has_been_mothballed"* is set
  - Remember this as target *"kdf_reactive_fleet_potential_1"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"fleet_has_been_mothballed"* is set
    - **None of the following:**
      - Target "kdf reactive fleet potential 1" exists AND Is the same as Target "kdf reactive fleet potential 1"
  - Remember this as target *"starfleet_reactive_fleet_potential_2"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"fleet_has_been_mothballed"* is set
    - **None of these:**
      - Target "kdf reactive fleet potential 1" exists AND Is the same as Target "kdf reactive fleet potential 1"
      - Target "kdf reactive fleet potential 2" exists AND Is the same as Target "kdf reactive fleet potential 2"
  - Remember this as target *"starfleet_reactive_fleet_potential_3"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"fleet_has_been_mothballed"* is set
    - **None of these:**
      - Target "kdf reactive fleet potential 1" exists AND Is the same as Target "kdf reactive fleet potential 1"
      - Target "kdf reactive fleet potential 2" exists AND Is the same as Target "kdf reactive fleet potential 2"
      - Target "kdf reactive fleet potential 3" exists AND Is the same as Target "kdf reactive fleet potential 3"
  - Remember this as target *"kdf_reactive_fleet_potential_4"*

## Options (6)

1. Convert \[kdf_convert_fleet_potential_1.GetName\].
2. Convert \[kdf_convert_fleet_potential_2.GetName\].
3. Convert \[kdf_convert_fleet_potential_3.GetName\].
4. Convert \[kdf_convert_fleet_potential_4.GetName\].
5. Revise list.
6. Back.

## Option 1 of 6: Convert \[kdf_convert_fleet_potential_1.GetName\].

Button text key: `STH_naval_museum.5040.a`

### Shows if

The option is only shown if:

- Target "kdf reactive fleet potential 1" exists

### Effects

- Set country flag *"fleet_convert_cooldown"* (360 days)
- **Target "kdf reactive fleet potential 1":**
  - Set fleet flag *"fleet_museum_convert"*

### Flags set

`fleet_convert_cooldown`, `fleet_museum_convert`

## Option 2 of 6: Convert \[kdf_convert_fleet_potential_2.GetName\].

Button text key: `STH_naval_museum.5040.b`

### Shows if

The option is only shown if:

- Target "kdf reactive fleet potential 2" exists

### Effects

- Set country flag *"fleet_convert_cooldown"* (360 days)
- **Target "kdf reactive fleet potential 2":**
  - Set fleet flag *"fleet_museum_convert"*

### Flags set

`fleet_convert_cooldown`, `fleet_museum_convert`

## Option 3 of 6: Convert \[kdf_convert_fleet_potential_3.GetName\].

Button text key: `STH_naval_museum.5040.c`

### Shows if

The option is only shown if:

- Target "kdf reactive fleet potential 3" exists

### Effects

- Set country flag *"fleet_convert_cooldown"* (360 days)
- **Target "kdf reactive fleet potential 3":**
  - Set fleet flag *"fleet_museum_convert"*

### Flags set

`fleet_convert_cooldown`, `fleet_museum_convert`

## Option 4 of 6: Convert \[kdf_convert_fleet_potential_4.GetName\].

Button text key: `STH_naval_museum.5040.d`

### Shows if

The option is only shown if:

- Target "kdf reactive fleet potential 4" exists

### Effects

- Set country flag *"fleet_convert_cooldown"* (360 days)
- **Target "kdf reactive fleet potential 4":**
  - Set fleet flag *"fleet_museum_convert"*

### Flags set

`fleet_convert_cooldown`, `fleet_museum_convert`

## Option 5 of 6: Revise list.

Button text key: `STH_borg_story.200.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5040](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5040.md)

### Triggers events

- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5040.md) (`STH_naval_museum.5040`)

## Option 6 of 6: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.4001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`)

## Triggered By (2)

Events that fire this event:

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`) - via option 7 "Convert Fleet to Historical Museum."
- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5040.md) (`STH_naval_museum.5040`) - via option 5 "Revise list."

## Triggers (2)

Events this event fires:

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`) - from option 6
- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5040.md) (`STH_naval_museum.5040`) - from option 5

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 10: [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`)
- depth 11: [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5040.md) (`STH_naval_museum.5040`) <- **this event**

## Flags set by this event

`fleet_convert_cooldown`, `fleet_museum_convert`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
