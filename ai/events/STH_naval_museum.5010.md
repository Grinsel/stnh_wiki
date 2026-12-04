# Convert to a Museum

- **Type:** Event
- **ID:** `STH_naval_museum.5010`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5010](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Convert to a Museum (text key `STH_naval_museum.5010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

A mothballed fleet can be converted into a museum fleet and dispatched into the orbit of one of our colonies. A museum fleet can provide the colony with a big boost in popularity, as history fans flock in to view a piece of Starfleet history.

Once the fleet is converted into a museum it can no longer serve as an active part of fleet operations. n

Dev Note: Make sure you rename the fleet you plan to reactive to help identify it from the list.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"fleet_has_been_mothballed"* is set
  - Remember this as target *"starfleet_convert_fleet_potential_1"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"fleet_has_been_mothballed"* is set
    - **None of the following:**
      - Target "starfleet convert fleet potential 1" exists AND Is the same as Target "starfleet convert fleet potential 1"
  - Remember this as target *"starfleet_convert_fleet_potential_2"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"fleet_has_been_mothballed"* is set
    - **None of these:**
      - Target "starfleet convert fleet potential 1" exists AND Is the same as Target "starfleet convert fleet potential 1"
      - Target "starfleet convert fleet potential 2" exists AND Is the same as Target "starfleet convert fleet potential 2"
  - Remember this as target *"starfleet_convert_fleet_potential_2"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"fleet_has_been_mothballed"* is set
    - **None of these:**
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
      - Target "starfleet convert fleet potential 1" exists AND Is the same as Target "starfleet convert fleet potential 1"
      - Target "starfleet convert fleet potential 2" exists AND Is the same as Target "starfleet convert fleet potential 2"
      - Target "starfleet convert fleet potential 3" exists AND Is the same as Target "starfleet convert fleet potential 3"
  - Remember this as target *"starfleet_convert_fleet_potential_4"*

## Options (6)

1. Convert \[starfleet_convert_fleet_potential_1.GetName\].
2. Convert \[starfleet_convert_fleet_potential_2.GetName\].
3. Convert \[starfleet_convert_fleet_potential_3.GetName\].
4. Convert \[starfleet_convert_fleet_potential_4.GetName\].
5. Revise list.
6. Back.

## Option 1 of 6: Convert \[starfleet_convert_fleet_potential_1.GetName\].

Button text key: `STH_naval_museum.5010.a`

### Shows if

The option is only shown if:

- Target "starfleet convert fleet potential 1" exists

### Effects

- Set country flag *"fleet_convert_cooldown"* (360 days)
- **Target "starfleet convert fleet potential 1":**
  - Set fleet flag *"fleet_museum_convert"*
- Trigger event [STH_naval_museum.5011](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) after 2 days

### Triggers events

- [Museum Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) (`STH_naval_museum.5011`)

### Flags set

`fleet_convert_cooldown`, `fleet_museum_convert`

## Option 2 of 6: Convert \[starfleet_convert_fleet_potential_2.GetName\].

Button text key: `STH_naval_museum.5010.b`

### Shows if

The option is only shown if:

- Target "starfleet convert fleet potential 2" exists

### Effects

- Set country flag *"fleet_convert_cooldown"* (360 days)
- **Target "starfleet convert fleet potential 2":**
  - Set fleet flag *"fleet_museum_convert"*
- Trigger event [STH_naval_museum.5011](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) after 2 days

### Triggers events

- [Museum Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) (`STH_naval_museum.5011`)

### Flags set

`fleet_convert_cooldown`, `fleet_museum_convert`

## Option 3 of 6: Convert \[starfleet_convert_fleet_potential_3.GetName\].

Button text key: `STH_naval_museum.5010.c`

### Shows if

The option is only shown if:

- Target "starfleet convert fleet potential 3" exists

### Effects

- Set country flag *"fleet_convert_cooldown"* (360 days)
- **Target "starfleet convert fleet potential 3":**
  - Set fleet flag *"fleet_museum_convert"*
- Trigger event [STH_naval_museum.5011](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) after 2 days

### Triggers events

- [Museum Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) (`STH_naval_museum.5011`)

### Flags set

`fleet_convert_cooldown`, `fleet_museum_convert`

## Option 4 of 6: Convert \[starfleet_convert_fleet_potential_4.GetName\].

Button text key: `STH_naval_museum.5010.d`

### Shows if

The option is only shown if:

- Target "starfleet convert fleet potential 4" exists

### Effects

- Set country flag *"fleet_convert_cooldown"* (360 days)
- **Target "starfleet convert fleet potential 4":**
  - Set fleet flag *"fleet_museum_convert"*
- Trigger event [STH_naval_museum.5011](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) after 2 days

### Triggers events

- [Museum Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) (`STH_naval_museum.5011`)

### Flags set

`fleet_convert_cooldown`, `fleet_museum_convert`

## Option 5 of 6: Revise list.

Button text key: `STH_borg_story.200.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5010.md)

### Triggers events

- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5010.md) (`STH_naval_museum.5010`)

## Option 6 of 6: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Triggered By (2)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 17 "Convert Fleet to Historical Museum."
- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5010.md) (`STH_naval_museum.5010`) - via option 5 "Revise list."

## Triggers (3)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 6
- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5010.md) (`STH_naval_museum.5010`) - from option 5
- [Museum Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) (`STH_naval_museum.5011`) - from option 1, option 2, option 3, option 4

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
- depth 9: [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)
- depth 10: [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5010.md) (`STH_naval_museum.5010`) <- **this event**

## Flags set by this event

`fleet_convert_cooldown`, `fleet_museum_convert`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
