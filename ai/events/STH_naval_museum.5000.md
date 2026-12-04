# Fleet Mothballing Operations

- **Type:** Event
- **ID:** `STH_naval_museum.5000`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5000](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Fleet Mothballing Operations (text key `STH_naval_museum.5000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

Every fleet reaches a point where operationally maintaining it becomes unproductive, especially as new vessels are commissioned.

Mothballing a fleet allows you to power down and put the vessel into storage within drydock, ready to be activated at a later date or converted into a museum ship. Mothballed fleets cannot be used until they are reactived, but have a significantly lower upkeep compared with active ships.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"flag_ship_nx"* is set OR Is Fleet Idle:
    - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **None of these:**
      - **For any owned ship where:**
        - Ship size is **Orbital Cannon**
      - **For any owned ship where:**
        - Ship size is **Deep Space Station**
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
  - Remember this as target *"starfleet_mothball_fleet_potential_1"*
- **Pick a random owned fleet:**
  - **Where:**
    - Is Fleet Idle: **yes**
    - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **None of these:**
      - **For any owned ship where:**
        - Ship size is **Orbital Cannon**
      - **For any owned ship where:**
        - Ship size is **Deep Space Station**
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
      - Target "starfleet mothball fleet potential 1" exists AND Is the same as Target "starfleet mothball fleet potential 1"
  - Remember this as target *"starfleet_mothball_fleet_potential_2"*
- **Pick a random owned fleet:**
  - **Where:**
    - Is Fleet Idle: **yes**
    - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **None of these:**
      - **For any owned ship where:**
        - Ship size is **Orbital Cannon**
      - **For any owned ship where:**
        - Ship size is **Deep Space Station**
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
      - Target "starfleet mothball fleet potential 1" exists AND Is the same as Target "starfleet mothball fleet potential 1"
      - Target "starfleet mothball fleet potential 2" exists AND Is the same as Target "starfleet mothball fleet potential 2"
  - Remember this as target *"starfleet_mothball_fleet_potential_3"*
- **Pick a random owned fleet:**
  - **Where:**
    - Is Fleet Idle: **yes**
    - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **None of these:**
      - **For any owned ship where:**
        - Ship size is **Orbital Cannon**
      - **For any owned ship where:**
        - Ship size is **Deep Space Station**
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
      - Target "starfleet mothball fleet potential 1" exists AND Is the same as Target "starfleet mothball fleet potential 1"
      - Target "starfleet mothball fleet potential 2" exists AND Is the same as Target "starfleet mothball fleet potential 2"
      - Target "starfleet mothball fleet potential 3" exists AND Is the same as Target "starfleet mothball fleet potential 3"
  - Remember this as target *"starfleet_mothball_fleet_potential_4"*
- **Pick a random owned fleet:**
  - **Where:**
    - Is Fleet Idle: **yes**
    - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **None of these:**
      - **For any owned ship where:**
        - Ship size is **Orbital Cannon**
      - **For any owned ship where:**
        - Ship size is **Deep Space Station**
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
      - Target "starfleet mothball fleet potential 1" exists AND Is the same as Target "starfleet mothball fleet potential 1"
      - Target "starfleet mothball fleet potential 2" exists AND Is the same as Target "starfleet mothball fleet potential 2"
      - Target "starfleet mothball fleet potential 3" exists AND Is the same as Target "starfleet mothball fleet potential 3"
      - Target "starfleet mothball fleet potential 4" exists AND Is the same as Target "starfleet mothball fleet potential 4"
  - Remember this as target *"starfleet_mothball_fleet_potential_5"*
- **Pick a random owned fleet:**
  - **Where:**
    - Is Fleet Idle: **yes**
    - Ship class is **Military Ship** OR Ship class is **Science Ship**
    - **None of these:**
      - **For any owned ship where:**
        - Ship size is **Orbital Cannon**
      - **For any owned ship where:**
        - Ship size is **Deep Space Station**
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
      - Target "starfleet mothball fleet potential 1" exists AND Is the same as Target "starfleet mothball fleet potential 1"
      - Target "starfleet mothball fleet potential 2" exists AND Is the same as Target "starfleet mothball fleet potential 2"
      - Target "starfleet mothball fleet potential 3" exists AND Is the same as Target "starfleet mothball fleet potential 3"
      - Target "starfleet mothball fleet potential 4" exists AND Is the same as Target "starfleet mothball fleet potential 4"
      - Target "starfleet mothball fleet potential 5" exists AND Is the same as Target "starfleet mothball fleet potential 5"
  - Remember this as target *"starfleet_mothball_fleet_potential_6"*

## Options (8)

1. Mothball \[starfleet_mothball_fleet_potential_1.GetName\].
2. Mothball \[starfleet_mothball_fleet_potential_2.GetName\].
3. Mothball \[starfleet_mothball_fleet_potential_3.GetName\].
4. Mothball \[starfleet_mothball_fleet_potential_4.GetName\].
5. Mothball \[starfleet_mothball_fleet_potential_5.GetName\].
6. Mothball \[starfleet_mothball_fleet_potential_6.GetName\].
7. Revise list.
8. Back.

## Option 1 of 8: Mothball \[starfleet_mothball_fleet_potential_1.GetName\].

Button text key: `STH_naval_museum.5000.a`

### Shows if

The option is only shown if:

- Target "starfleet mothball fleet potential 1" exists

### Effects

- Set country flag *"fleet_mothball_cooldown"* (360 days)
- **Target "starfleet mothball fleet potential 1":**
  - Set fleet flag *"fleet_mothballing_in_progress"*
  - Trigger event [STH_naval_museum.5001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5001.md)
  - **The leader:**
    - Unassign leader
  - Rename to **"Fleet Due For Mothballing"**

### Triggers events

- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5001.md) (`STH_naval_museum.5001`)

### Flags set

`fleet_mothball_cooldown`, `fleet_mothballing_in_progress`

## Option 2 of 8: Mothball \[starfleet_mothball_fleet_potential_2.GetName\].

Button text key: `STH_naval_museum.5000.b`

### Shows if

The option is only shown if:

- Target "starfleet mothball fleet potential 2" exists

### Effects

- Set country flag *"fleet_mothball_cooldown"* (360 days)
- **Target "starfleet mothball fleet potential 2":**
  - Set fleet flag *"fleet_mothballing_in_progress"*
  - Trigger event [STH_naval_museum.5001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5001.md)
  - **The leader:**
    - Unassign leader
  - Rename to **"Fleet Due For Mothballing"**

### Triggers events

- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5001.md) (`STH_naval_museum.5001`)

### Flags set

`fleet_mothball_cooldown`, `fleet_mothballing_in_progress`

## Option 3 of 8: Mothball \[starfleet_mothball_fleet_potential_3.GetName\].

Button text key: `STH_naval_museum.5000.c`

### Shows if

The option is only shown if:

- Target "starfleet mothball fleet potential 3" exists

### Effects

- Set country flag *"fleet_mothball_cooldown"* (360 days)
- **Target "starfleet mothball fleet potential 3":**
  - Set fleet flag *"fleet_mothballing_in_progress"*
  - Trigger event [STH_naval_museum.5001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5001.md)
  - **The leader:**
    - Unassign leader
  - Rename to **"Fleet Due For Mothballing"**

### Triggers events

- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5001.md) (`STH_naval_museum.5001`)

### Flags set

`fleet_mothball_cooldown`, `fleet_mothballing_in_progress`

## Option 4 of 8: Mothball \[starfleet_mothball_fleet_potential_4.GetName\].

Button text key: `STH_naval_museum.5000.d`

### Shows if

The option is only shown if:

- Target "starfleet mothball fleet potential 4" exists

### Effects

- Set country flag *"fleet_mothball_cooldown"* (360 days)
- **Target "starfleet mothball fleet potential 4":**
  - Set fleet flag *"fleet_mothballing_in_progress"*
  - Trigger event [STH_naval_museum.5001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5001.md)
  - **The leader:**
    - Unassign leader
  - Rename to **"Fleet Due For Mothballing"**

### Triggers events

- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5001.md) (`STH_naval_museum.5001`)

### Flags set

`fleet_mothball_cooldown`, `fleet_mothballing_in_progress`

## Option 5 of 8: Mothball \[starfleet_mothball_fleet_potential_5.GetName\].

Button text key: `STH_naval_museum.5000.e`

### Shows if

The option is only shown if:

- Target "starfleet mothball fleet potential 5" exists

### Effects

- Set country flag *"fleet_mothball_cooldown"* (360 days)
- **Target "starfleet mothball fleet potential 5":**
  - Set fleet flag *"fleet_mothballing_in_progress"*
  - Trigger event [STH_naval_museum.5001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5001.md)
  - **The leader:**
    - Unassign leader
  - Rename to **"Fleet Due For Mothballing"**

### Triggers events

- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5001.md) (`STH_naval_museum.5001`)

### Flags set

`fleet_mothball_cooldown`, `fleet_mothballing_in_progress`

## Option 6 of 8: Mothball \[starfleet_mothball_fleet_potential_6.GetName\].

Button text key: `STH_naval_museum.5000.f`

### Shows if

The option is only shown if:

- Target "starfleet mothball fleet potential 6" exists

### Effects

- **Target "starfleet mothball fleet potential 6":**
  - Set fleet flag *"fleet_mothballing_in_progress"*
  - Trigger event [STH_naval_museum.5001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5001.md)
  - **The leader:**
    - Unassign leader
  - Rename to **"Fleet Due For Mothballing"**

### Triggers events

- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5001.md) (`STH_naval_museum.5001`)

### Flags set

`fleet_mothballing_in_progress`

## Option 7 of 8: Revise list.

Button text key: `STH_borg_story.200.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5000.md)

### Triggers events

- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5000.md) (`STH_naval_museum.5000`)

## Option 8 of 8: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## After Effects

Executed after the player has picked an option (whichever it is):

- Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (2)

Events that fire this event:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - via option 15 "Mothball a Fleet."
- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5000.md) (`STH_naval_museum.5000`) - via option 7 "Revise list."

## Triggers (3)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 8
- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5000.md) (`STH_naval_museum.5000`) - from option 7
- [Fleet Ready for Mothballing](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5001.md) (`STH_naval_museum.5001`) - from option 1, option 2, option 3, option 4, option 5, option 6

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
- depth 10: [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5000.md) (`STH_naval_museum.5000`) <- **this event**

## Flags set by this event

`fleet_mothball_cooldown`, `fleet_mothballing_in_progress`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
