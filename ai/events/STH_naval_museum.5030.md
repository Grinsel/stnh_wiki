# Fleet Mothballing Operations

- **Type:** Event
- **ID:** `STH_naval_museum.5030`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5030](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Fleet Mothballing Operations (text key `STH_naval_museum.5030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_museum_room` ([image](https://www.stnewhorizons.org/pictures/klingon_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

All noble vessels must come to an end, and whilst a ship cannot make the glorious to Sto-Vo-Kor, it can still serve a purpose whilst mothballed.

Mothballing a fleet allows you to power down and put the vessel into storage within drydock, ready to be activated at a later date or converted into a war museum ship. Mothballed fleets cannot be used until they are reactivated, but have significantly lower upkeep compared with active ships.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"naval_museum_country"*
  - **The leader:**
    - Remember this as target *"naval_museum_administrator"*
- **Pick a random owned fleet:**
  - **Where:**
    - Is Fleet Idle: **yes**
    - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **None of these:**
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
  - Remember this as target *"kdf_mothball_fleet_potential_1"*
- **Pick a random owned fleet:**
  - **Where:**
    - Is Fleet Idle: **yes**
    - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **None of these:**
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
      - Target "kdf mothball fleet potential 1" exists AND Is the same as Target "kdf mothball fleet potential 1"
  - Remember this as target *"kdf_mothball_fleet_potential_2"*
- **Pick a random owned fleet:**
  - **Where:**
    - Is Fleet Idle: **yes**
    - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **None of these:**
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
      - Target "kdf mothball fleet potential 1" exists AND Is the same as Target "kdf mothball fleet potential 1"
      - Target "kdf mothball fleet potential 2" exists AND Is the same as Target "kdf mothball fleet potential 2"
  - Remember this as target *"kdf_mothball_fleet_potential_3"*
- **Pick a random owned fleet:**
  - **Where:**
    - Is Fleet Idle: **yes**
    - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **None of these:**
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
      - Target "kdf mothball fleet potential 1" exists AND Is the same as Target "kdf mothball fleet potential 1"
      - Target "kdf mothball fleet potential 2" exists AND Is the same as Target "kdf mothball fleet potential 2"
      - Target "kdf mothball fleet potential 3" exists AND Is the same as Target "kdf mothball fleet potential 3"
  - Remember this as target *"kdf_mothball_fleet_potential_4"*
- **Pick a random owned fleet:**
  - **Where:**
    - Is Fleet Idle: **yes**
    - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **None of these:**
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
      - Target "kdf mothball fleet potential 1" exists AND Is the same as Target "kdf mothball fleet potential 1"
      - Target "kdf mothball fleet potential 2" exists AND Is the same as Target "kdf mothball fleet potential 2"
      - Target "kdf mothball fleet potential 3" exists AND Is the same as Target "kdf mothball fleet potential 3"
      - Target "kdf mothball fleet potential 4" exists AND Is the same as Target "kdf mothball fleet potential 4"
  - Remember this as target *"kdf_mothball_fleet_potential_5"*
- **Pick a random owned fleet:**
  - **Where:**
    - Is Fleet Idle: **yes**
    - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **None of these:**
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
      - Target "kdf mothball fleet potential 1" exists AND Is the same as Target "kdf mothball fleet potential 1"
      - Target "kdf mothball fleet potential 2" exists AND Is the same as Target "kdf mothball fleet potential 2"
      - Target "kdf mothball fleet potential 3" exists AND Is the same as Target "kdf mothball fleet potential 3"
      - Target "kdf mothball fleet potential 4" exists AND Is the same as Target "kdf mothball fleet potential 4"
      - Target "kdf mothball fleet potential 5" exists AND Is the same as Target "kdf mothball fleet potential 5"
  - Remember this as target *"kdf_mothball_fleet_potential_6"*

## Options (8)

1. Mothball \[kdf_mothball_fleet_potential_1.GetName\].
2. Mothball \[kdf_mothball_fleet_potential_2.GetName\].
3. Mothball \[kdf_mothball_fleet_potential_3.GetName\].
4. Mothball \[kdf_mothball_fleet_potential_4.GetName\].
5. Mothball \[kdf_mothball_fleet_potential_5.GetName\].
6. Mothball \[kdf_mothball_fleet_potential_6.GetName\].
7. Revise list.
8. Back.

## Option 1 of 8: Mothball \[kdf_mothball_fleet_potential_1.GetName\].

Button text key: `STH_naval_museum.5030.a`

### Shows if

The option is only shown if:

- Target "kdf mothball fleet potential 1" exists

### Effects

- Set country flag *"fleet_mothball_cooldown"* (360 days)
- **Target "kdf mothball fleet potential 1":**
  - Set fleet flag *"fleet_mothballing_in_progress"*
  - Trigger event [STH_naval_museum.5031](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md)
  - **The leader:**
    - Unassign leader
  - Rename to **"Fleet Due For Mothballing"**

### Triggers events

- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md) (`STH_naval_museum.5031`)

### Flags set

`fleet_mothball_cooldown`, `fleet_mothballing_in_progress`

## Option 2 of 8: Mothball \[kdf_mothball_fleet_potential_2.GetName\].

Button text key: `STH_naval_museum.5030.b`

### Shows if

The option is only shown if:

- Target "kdf mothball fleet potential 2" exists

### Effects

- Set country flag *"fleet_mothball_cooldown"* (360 days)
- **Target "kdf mothball fleet potential 2":**
  - Set fleet flag *"fleet_mothballing_in_progress"*
  - Trigger event [STH_naval_museum.5031](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md)
  - **The leader:**
    - Unassign leader
  - Rename to **"Fleet Due For Mothballing"**

### Triggers events

- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md) (`STH_naval_museum.5031`)

### Flags set

`fleet_mothball_cooldown`, `fleet_mothballing_in_progress`

## Option 3 of 8: Mothball \[kdf_mothball_fleet_potential_3.GetName\].

Button text key: `STH_naval_museum.5030.c`

### Shows if

The option is only shown if:

- Target "kdf mothball fleet potential 3" exists

### Effects

- Set country flag *"fleet_mothball_cooldown"* (360 days)
- **Target "kdf mothball fleet potential 3":**
  - Set fleet flag *"fleet_mothballing_in_progress"*
  - Trigger event [STH_naval_museum.5031](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md)
  - **The leader:**
    - Unassign leader
  - Rename to **"Fleet Due For Mothballing"**

### Triggers events

- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md) (`STH_naval_museum.5031`)

### Flags set

`fleet_mothball_cooldown`, `fleet_mothballing_in_progress`

## Option 4 of 8: Mothball \[kdf_mothball_fleet_potential_4.GetName\].

Button text key: `STH_naval_museum.5030.d`

### Shows if

The option is only shown if:

- Target "kdf mothball fleet potential 4" exists

### Effects

- Set country flag *"fleet_mothball_cooldown"* (360 days)
- **Target "kdf mothball fleet potential 4":**
  - Set fleet flag *"fleet_mothballing_in_progress"*
  - Trigger event [STH_naval_museum.5031](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md)
  - **The leader:**
    - Unassign leader
  - Rename to **"Fleet Due For Mothballing"**

### Triggers events

- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md) (`STH_naval_museum.5031`)

### Flags set

`fleet_mothball_cooldown`, `fleet_mothballing_in_progress`

## Option 5 of 8: Mothball \[kdf_mothball_fleet_potential_5.GetName\].

Button text key: `STH_naval_museum.5030.e`

### Shows if

The option is only shown if:

- Target "kdf mothball fleet potential 5" exists

### Effects

- Set country flag *"fleet_mothball_cooldown"* (360 days)
- **Target "kdf mothball fleet potential 5":**
  - Set fleet flag *"fleet_mothballing_in_progress"*
  - Trigger event [STH_naval_museum.5031](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md)
  - **The leader:**
    - Unassign leader
  - Rename to **"Fleet Due For Mothballing"**

### Triggers events

- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md) (`STH_naval_museum.5031`)

### Flags set

`fleet_mothball_cooldown`, `fleet_mothballing_in_progress`

## Option 6 of 8: Mothball \[kdf_mothball_fleet_potential_6.GetName\].

Button text key: `STH_naval_museum.5030.f`

### Shows if

The option is only shown if:

- Target "kdf mothball fleet potential 6" exists

### Effects

- **Target "kdf mothball fleet potential 6":**
  - Set fleet flag *"fleet_mothballing_in_progress"*
  - Trigger event [STH_naval_museum.5031](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md)
  - **The leader:**
    - Unassign leader
  - Rename to **"Fleet Due For Mothballing"**

### Triggers events

- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md) (`STH_naval_museum.5031`)

### Flags set

`fleet_mothballing_in_progress`

## Option 7 of 8: Revise list.

Button text key: `STH_borg_story.200.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5030](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5030.md)

### Triggers events

- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5030.md) (`STH_naval_museum.5030`)

## Option 8 of 8: Back.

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

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`) - via option 5 "Mothball a Fleet."
- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5030.md) (`STH_naval_museum.5030`) - via option 7 "Revise list."

## Triggers (3)

Events this event fires:

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`) - from option 8
- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5030.md) (`STH_naval_museum.5030`) - from option 7
- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5031.md) (`STH_naval_museum.5031`) - from option 1, option 2, option 3, option 4, option 5, option 6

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
- depth 11: [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5030.md) (`STH_naval_museum.5030`) <- **this event**

## Flags set by this event

`fleet_mothball_cooldown`, `fleet_mothballing_in_progress`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
