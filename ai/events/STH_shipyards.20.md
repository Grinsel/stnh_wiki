# Flagship Retirement

- **Type:** Event
- **ID:** `STH_shipyards.20`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.20](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Flagship Retirement (text key `STH_shipyards.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `utopia_planitia_room` ([image](https://www.stnewhorizons.org/pictures/utopia_planitia_room.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

New designs are unlocked when the class of starship is available to design, we will notify you when a new design is available.

Retiring a flagship design renders it no longer available for design and opens up the next design class as long as you have researched the technology.

In order to then commission the Starship you must first decommission your old flagship, giving it a worthy retirement.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_shipyards_diplomacy_engaged"*

## Options (10)

1. Retire the Enterprise NX-01.
2. Retire the Enterprise.
3. Retire the Enterprise-A
4. Retire the Enterprise-B.
5. Retire the Enterprise-C.
6. Retire the Enterprise-D.
7. Retire the Enterprise-E.
8. Retire the Enterprise-F.
9. Back.
10. Goodbye.

## Option 1 of 10: Retire the Enterprise NX-01.

Button text key: `STH_shipyards.20.a`

### Requires

The option can only be picked if:

- **Not:** Country flag *"fed_hero_ship_nx_decom"* is set

### Shows if

The option is only shown if:

- Country flag *"enterpriseNX_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.2001](https://www.stnewhorizons.org/ai/events/STH_shipyards.2001.md) after 1 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2001.md) (`STH_shipyards.2001`)

## Option 2 of 10: Retire the Enterprise.

Button text key: `STH_shipyards.20.b`

### Requires

The option can only be picked if:

- **Not:** Country flag *"fed_exploration_cruiser_con_decom"* is set

### Shows if

The option is only shown if:

- Country flag *"enterprise_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.2002](https://www.stnewhorizons.org/ai/events/STH_shipyards.2002.md) after 1 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2002.md) (`STH_shipyards.2002`)

## Option 3 of 10: Retire the Enterprise-A

Button text key: `STH_shipyards.20.refit`

### Requires

The option can only be picked if:

- **Not:** Country flag *"fed_exploration_cruiser_cona_decom"* is set

### Shows if

The option is only shown if:

- Country flag *"fed_exploration_cruiser_con_decom"* is set
- Country flag *"enterpriseA_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.2008](https://www.stnewhorizons.org/ai/events/STH_shipyards.2008.md) after 1 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2008.md) (`STH_shipyards.2008`)

## Option 4 of 10: Retire the Enterprise-B.

Button text key: `STH_shipyards.20.c`

### Requires

The option can only be picked if:

- **Not:** Country flag *"fed_exploration_cruiser_exc_decom"* is set

### Shows if

The option is only shown if:

- Country flag *"enterpriseB_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.2003](https://www.stnewhorizons.org/ai/events/STH_shipyards.2003.md) after 1 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2003.md) (`STH_shipyards.2003`)

## Option 5 of 10: Retire the Enterprise-C.

Button text key: `STH_shipyards.20.d`

### Requires

The option can only be picked if:

- **Not:** Country flag *"fed_exploration_cruiser_amb_decom"* is set

### Shows if

The option is only shown if:

- Country flag *"enterpriseC_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.2004](https://www.stnewhorizons.org/ai/events/STH_shipyards.2004.md) after 1 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2004.md) (`STH_shipyards.2004`)

## Option 6 of 10: Retire the Enterprise-D.

Button text key: `STH_shipyards.20.e`

### Requires

The option can only be picked if:

- **Not:** Country flag *"fed_exploration_cruiser_gal_decom"* is set

### Shows if

The option is only shown if:

- Country flag *"enterpriseD_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.2005](https://www.stnewhorizons.org/ai/events/STH_shipyards.2005.md) after 1 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2005.md) (`STH_shipyards.2005`)

## Option 7 of 10: Retire the Enterprise-E.

Button text key: `STH_shipyards.20.f`

### Requires

The option can only be picked if:

- **Not:** Country flag *"fed_exploration_cruiser_sov_decom"* is set

### Shows if

The option is only shown if:

- Country flag *"enterpriseE_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.2006](https://www.stnewhorizons.org/ai/events/STH_shipyards.2006.md) after 1 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2006.md) (`STH_shipyards.2006`)

## Option 8 of 10: Retire the Enterprise-F.

Button text key: `STH_shipyards.20.g`

### Requires

The option can only be picked if:

- **Not:** Country flag *"fed_command_cruiser_odyssey_decom"* is set

### Shows if

The option is only shown if:

- Country flag *"enterpriseF_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.2007](https://www.stnewhorizons.org/ai/events/STH_shipyards.2007.md) after 1 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2007.md) (`STH_shipyards.2007`)

## Option 9 of 10: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.10](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)

## Option 10 of 10: Goodbye.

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

## Triggered By (1)

Events that fire this event:

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - via option 7 "Decommission Flagships."

## Triggers (9)

Events this event fires:

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - from option 9
- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2001.md) (`STH_shipyards.2001`) - from option 1
- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2002.md) (`STH_shipyards.2002`) - from option 2
- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2003.md) (`STH_shipyards.2003`) - from option 4
- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2004.md) (`STH_shipyards.2004`) - from option 5
- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2005.md) (`STH_shipyards.2005`) - from option 6
- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2006.md) (`STH_shipyards.2006`) - from option 7
- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2007.md) (`STH_shipyards.2007`) - from option 8
- [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2008.md) (`STH_shipyards.2008`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Flagship Retirement](https://www.stnewhorizons.org/ai/events/STH_shipyards.20.md) (`STH_shipyards.20`) <- **this event**

## Flags set by this event

`naval_shipyards_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
