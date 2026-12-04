# Reactivate a Mothballed Fleet

- **Type:** Event
- **ID:** `STH_naval_museum.5033`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5033](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5033)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Reactivate a Mothballed Fleet (text key `STH_naval_museum.5033.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

The call of the warrior has taken place and you want to place a mothballed fleet back into service, there could be many reasons to reactive a fleet, such as defense or an offensive campaign. Reactivated Fleets will take some time to get back up to operational standards, so make sure you plan ahead.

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
  - Remember this as target *"kdf_reactive_fleet_potential_2"*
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
      - Fleet flag *"fleet_has_been_mothballed"* is set
      - Fleet flag *"fleet_mothballing_in_progress"* is set
      - Target "kdf reactive fleet potential 1" exists AND Is the same as Target "kdf reactive fleet potential 1"
      - Target "kdf reactive fleet potential 2" exists AND Is the same as Target "kdf reactive fleet potential 2"
      - Target "kdf reactive fleet potential 3" exists AND Is the same as Target "kdf reactive fleet potential 3"
  - Remember this as target *"kdf_reactive_fleet_potential_4"*

## Options (6)

1. Reactivate \[kdf_reactive_fleet_potential_1.GetName\].
2. Reactivate \[kdf_reactive_fleet_potential_2.GetName\].
3. Reactivate \[kdf_reactive_fleet_potential_3.GetName\].
4. Reactivate \[kdf_reactive_fleet_potential_4.GetName\].
5. Revise list.
6. Back.

## Option 1 of 6: Reactivate \[kdf_reactive_fleet_potential_1.GetName\].

Button text key: `STH_naval_museum.5033.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 300
- Has Trained Officers: Amount: at least 100

### Shows if

The option is only shown if:

- Target "kdf reactive fleet potential 1" exists

### Effects

- Set country flag *"fleet_reactivate_cooldown"* (360 days)
- Gain Unity -300, Trained Officers -100
- **Target "kdf reactive fleet potential 1":**
  - Set fleet flag *"fleet_activation_in_progress"*
  - Trigger event [STH_naval_museum.5034](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5034.md) after 90 days
  - Rename to **""**

### Triggers events

- [\[This.GetName\] Now Active](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5034.md) (`STH_naval_museum.5034`)

### Flags set

`fleet_activation_in_progress`, `fleet_reactivate_cooldown`

## Option 2 of 6: Reactivate \[kdf_reactive_fleet_potential_2.GetName\].

Button text key: `STH_naval_museum.5033.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 300
- Has Trained Officers: Amount: at least 100

### Shows if

The option is only shown if:

- Target "kdf reactive fleet potential 2" exists

### Effects

- Set country flag *"fleet_reactivate_cooldown"* (360 days)
- Gain Unity -300, Trained Officers -100
- **Target "kdf reactive fleet potential 2":**
  - Set fleet flag *"fleet_activation_in_progress"*
  - Trigger event [STH_naval_museum.5034](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5034.md) after 90 days
  - Rename to **""**

### Triggers events

- [\[This.GetName\] Now Active](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5034.md) (`STH_naval_museum.5034`)

### Flags set

`fleet_activation_in_progress`, `fleet_reactivate_cooldown`

## Option 3 of 6: Reactivate \[kdf_reactive_fleet_potential_3.GetName\].

Button text key: `STH_naval_museum.5033.c`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 300
- Has Trained Officers: Amount: at least 100

### Shows if

The option is only shown if:

- Target "kdf reactive fleet potential 3" exists

### Effects

- Set country flag *"fleet_reactivate_cooldown"* (360 days)
- Gain Unity -300, Trained Officers -100
- **Target "kdf reactive fleet potential 3":**
  - Set fleet flag *"fleet_activation_in_progress"*
  - Trigger event [STH_naval_museum.5034](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5034.md) after 90 days
  - Rename to **""**

### Triggers events

- [\[This.GetName\] Now Active](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5034.md) (`STH_naval_museum.5034`)

### Flags set

`fleet_activation_in_progress`, `fleet_reactivate_cooldown`

## Option 4 of 6: Reactivate \[kdf_reactive_fleet_potential_4.GetName\].

Button text key: `STH_naval_museum.5033.d`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 300
- Has Trained Officers: Amount: at least 100

### Shows if

The option is only shown if:

- Target "kdf reactive fleet potential 4" exists

### Effects

- Set country flag *"fleet_reactivate_cooldown"* (360 days)
- Gain Unity -300, Trained Officers -100
- **Target "kdf reactive fleet potential 4":**
  - Set fleet flag *"fleet_activation_in_progress"*
  - Trigger event [STH_naval_museum.5034](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5034.md) after 90 days
  - Rename to **""**

### Triggers events

- [\[This.GetName\] Now Active](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5034.md) (`STH_naval_museum.5034`)

### Flags set

`fleet_activation_in_progress`, `fleet_reactivate_cooldown`

## Option 5 of 6: Revise list.

Button text key: `STH_borg_story.200.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5033](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5033.md)

### Triggers events

- [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5033.md) (`STH_naval_museum.5033`)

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

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`) - via option 6 "Reactive a Mothballed Fleet."
- [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5033.md) (`STH_naval_museum.5033`) - via option 5 "Revise list."

## Triggers (3)

Events this event fires:

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`) - from option 6
- [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5033.md) (`STH_naval_museum.5033`) - from option 5
- [\[This.GetName\] Now Active](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5034.md) (`STH_naval_museum.5034`) - from option 1, option 2, option 3, option 4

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
- depth 11: [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5033.md) (`STH_naval_museum.5033`) <- **this event**

## Flags set by this event

`fleet_activation_in_progress`, `fleet_reactivate_cooldown`, `naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
