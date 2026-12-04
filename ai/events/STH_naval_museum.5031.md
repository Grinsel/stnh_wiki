# Fleet Ready for Mothballing

- **Type:** Event
- **ID:** `STH_naval_museum.5031`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5031](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5031)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Fleet Ready for Mothballing (text key `STH_naval_museum.5001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `this`
- **Picture:** `sth_GFX_evt_klingonShip` ([image](https://www.stnewhorizons.org/pictures/klingonShip.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

\[This.GetName\] has reached the Starfleet Naval Museum and the crews have disembarked and been reassigned, over the next few weeks and months Starfleet Corp. of Engineers will begin removing systems and packing away items onboard the ships.

## Trigger Conditions

The event can only fire if:

- The owner exists
- Fleet flag *"fleet_mothballing_in_progress"* is set
- **Not:** Fleet flag *"fleet_has_been_mothballed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Has Megastructure Museum Kdf
    - Remember this as target *"naval_museum_planet_mothball"*
  - **If the following is true:**
    - **Not:** Target "naval museum planet mothball" exists
  - **Then do:**
    - **The owner -> The capital planet:**
      - Remember this as target *"naval_museum_planet_mothball"*

## Options (2)

1. Mothball the Fleet.
2. Cancel the Operation.

## Option 1 of 2: Mothball the Fleet.

Button text key: `STH_naval_museum.5001.a`

**Tooltip:** *This fleet will move to the naval museum to begin the process of going into mothball.* (key `STH_naval_museum.5001.a.tooltip`)

### Requires

The option can only be picked if:

- Target "naval museum planet mothball" exists

### Effects

- ***Behind the scenes:***
  - **Auto Move To Planet:**
    - **Target:** event_target:naval_museum_planet_mothball
    - Clear Auto Move On Arrival: **yes**
  - Set fleet flag *"fleet_mothballing_in_progress"*

### Flags set

`fleet_mothballing_in_progress`

## Option 2 of 2: Cancel the Operation.

Button text key: `STH_naval_museum.5001.b`

### Effects

- Remove fleet flag *"fleet_mothballing_in_progress"*
- **The owner:**
  - Remove country flag *"fleet_mothball_cooldown"*

## Triggered By (1)

Events that fire this event:

- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5030.md) (`STH_naval_museum.5030`) - via option 1 "Mothball \[kdf_mothball_fleet_potential_1.GetName\].", option 2 "Mothball \[kdf_mothball_fleet_potential_2.GetName\].", option 3 "Mothball \[kdf_mothball_fleet_potential_3.GetName\].", option 4 "Mothball \[kdf_mothball_fleet_potential_4.GetName\].", option 5 "Mothball \[kdf_mothball_fleet_potential_5.GetName\].", option 6 "Mothball \[kdf_mothball_fleet_potential_6.GetName\]."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 11: [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5030.md) (`STH_naval_museum.5030`)
- depth 12: [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md) (`STH_naval_museum.5031`) <- **this event**

## Flags set by this event

`fleet_mothballing_in_progress`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
