# Available Starship designs

- **Type:** Event
- **ID:** `STH_shipyards.4000`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.4000](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.4000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Available Starship designs (text key `STH_shipyards.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_bridge_room` ([image](https://www.stnewhorizons.org/pictures/klingon_bridge_room.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The following starship variants have been passed to the ASDB are are ready to be commissioned.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_shipyards_diplomacy_engaged"*

## Options (5)

1. 2150-2290 Era Ships.
2. 2290-2360 Era Ships.
3. 2360+ Era Ships.
4. Back.
5. Goodbye.

## Option 1 of 5: 2150-2290 Era Ships.

Button text key: `STH_shipyards.29.tos`

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.4001](https://www.stnewhorizons.org/ai/events/STH_shipyards.4001.md)

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4001.md) (`STH_shipyards.4001`)

## Option 2 of 5: 2290-2360 Era Ships.

Button text key: `STH_shipyards.29.tng`

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.4002](https://www.stnewhorizons.org/ai/events/STH_shipyards.4002.md)

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4002.md) (`STH_shipyards.4002`)

## Option 3 of 5: 2360+ Era Ships.

Button text key: `STH_shipyards.29.nem`

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.4003](https://www.stnewhorizons.org/ai/events/STH_shipyards.4003.md)

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4003.md) (`STH_shipyards.4003`)

## Option 4 of 5: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.4000](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md) (`STH_shipyards.4000`)

## Option 5 of 5: Goodbye.

Button text key: `STH_naval_museum.1001.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"kdf_shipyard_leader"* is set
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (6)

Events that fire this event:

- [`STH_shipyards.1`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1.md) - via its own effects (not a specific option)
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md) (`STH_shipyards.4000`) - via option 4 "Back."
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4001.md) (`STH_shipyards.4001`) - via option 7 "Back."
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4002.md) (`STH_shipyards.4002`) - via option 7 "Back."
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4003.md) (`STH_shipyards.4003`) - via option 3 "Back."
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.5000.md) (`STH_shipyards.5000`) - via option 4 "Back."

## Triggers (4)

Events this event fires:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md) (`STH_shipyards.4000`) - from option 4
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4001.md) (`STH_shipyards.4001`) - from option 1
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4002.md) (`STH_shipyards.4002`) - from option 2
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4003.md) (`STH_shipyards.4003`) - from option 3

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
- depth 8: [`STH_shipyards.1`](https://www.stnewhorizons.org/ai/events/STH_shipyards.1.md)
- depth 9: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.4000.md) (`STH_shipyards.4000`) <- **this event**

## Flags set by this event

`naval_shipyards_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
