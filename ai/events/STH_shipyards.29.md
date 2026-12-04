# Available Starship designs

- **Type:** Event
- **ID:** `STH_shipyards.29`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.29](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.29)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Available Starship designs (text key `STH_shipyards.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `utopia_planitia_room` ([image](https://www.stnewhorizons.org/pictures/utopia_planitia_room.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The following starship variants have been passed to the ASDB are are ready to be commissioned.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_shipyards_diplomacy_engaged"*

## Options (6)

1. United Earth Era Ships.
2. 2150-2290 Era Ships.
3. 2290-2360 Era Ships.
4. 2360+ Era Ships.
5. Back.
6. Goodbye.

## Option 1 of 6: United Earth Era Ships.

Button text key: `STH_shipyards.29.ue`

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.101](https://www.stnewhorizons.org/ai/events/STH_shipyards.101.md)

### Triggers events

- [NX-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.101.md) (`STH_shipyards.101`)

## Option 2 of 6: 2150-2290 Era Ships.

Button text key: `STH_shipyards.29.tos`

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.30](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md)

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)

## Option 3 of 6: 2290-2360 Era Ships.

Button text key: `STH_shipyards.29.tng`

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.31](https://www.stnewhorizons.org/ai/events/STH_shipyards.31.md)

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.31.md) (`STH_shipyards.31`)

## Option 4 of 6: 2360+ Era Ships.

Button text key: `STH_shipyards.29.nem`

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.32](https://www.stnewhorizons.org/ai/events/STH_shipyards.32.md)

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.32.md) (`STH_shipyards.32`)

## Option 5 of 6: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.10](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)

## Option 6 of 6: Goodbye.

Button text key: `STH_naval_museum.1001.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"utopia_leader"* is set
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (4)

Events that fire this event:

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - via option 4 "Display Available Starship Designs."
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`) - via option 9 "Back."
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.31.md) (`STH_shipyards.31`) - via option 15 "Back."
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.32.md) (`STH_shipyards.32`) - via option 9 "Back."

## Triggers (5)

Events this event fires:

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - from option 5
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`) - from option 2
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.31.md) (`STH_shipyards.31`) - from option 3
- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.32.md) (`STH_shipyards.32`) - from option 4
- [NX-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.101.md) (`STH_shipyards.101`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`) <- **this event**

## Flags set by this event

`naval_shipyards_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
