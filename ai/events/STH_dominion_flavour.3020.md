# Naval Provisions

- **Type:** Event
- **ID:** `STH_dominion_flavour.3020`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3020](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Naval Provisions (text key `STH_dominion_flavour.3020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

We keep our citizens safe - and in exchange we grant them some leeway. There is a Jem'Hadar garrison on every planet and in every city but it is the responsibility of each member to defend their own territory with their own militia and navy.

Yet when the tides of war stir the flow of the Link, we have the full right to commandeer every civilian construction facility to our needs. Afterwards the Vorta complain about the cost and upset to the local economy, as is their way, but what is important is that the Jem'Hadar gain their ships in time, to protect the good of all the Dominion.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Options (4)

1. Commission a Small Fleet.
2. Commission a Moderate Fleet.
3. Commission a Large Fleet.
4. Back.

## Option 1 of 4: Commission a Small Fleet.

Button text key: `STH_dominion_flavour.3020.a`

**Tooltip:** *Commission a small Jem'Hadar patrol unit at the \[From.GetName\]'s shipyards, composed of 3 light Attack Fighters. This will cause a mild -10 impact to our relations with the \[From.GetName\], due to the disruption of their economy. This commission will cost us: Influence: -100 Minerals: -250 Energy: -250 The patrol unit will be ready for use in 30 Days in orbit around \[from.Capital.GetName\].* (key `STH_dominion_flavour.3020.a.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 100
- Has Minerals: Amount: at least 250
- Has Energy Credits: Amount: at least 250
- The source exists
- **The source:**
  - **Opinion:**
    - Who: Root
    - Value: more than 75
  - **Not:** Country flag *"demanded_small_fleet"* is set

### Effects

- ***Behind the scenes:***
  - Gain Influence -100, Energy Credits -250, Minerals -250
  - **The source:**
    - Apply opinion modifier *"opinion_demanded_small_fleet"* towards The root scope
    - Set country flag *"demanded_small_fleet"* (900 days)
  - Trigger event [STH_dominion_flavour.3021](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3021.md) after 30 days

### Triggers events

- [Requisitioned Fleet Arrives](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3021.md) (`STH_dominion_flavour.3021`)

### Flags set

`demanded_small_fleet`

## Option 2 of 4: Commission a Moderate Fleet.

Button text key: `STH_dominion_flavour.3020.b`

**Tooltip:** *Commission a small Jem'Hadar destroyer wing at the \[From.GetName\]'s shipyards, composed of 1 medium Destroyer and 3 light Attack Fighters. This will cause a light -20 impact to our relations with the \[From.GetName\], due to the disruption of their economy. This commission will cost us: Influence: -150 Minerals: -500 Energy: -500 The destroyer wing will be ready for use in 90 Days in orbit around \[from.Capital.GetName\].* (key `STH_dominion_flavour.3020.b.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 150
- Has Minerals: Amount: at least 500
- Has Energy Credits: Amount: at least 500
- Has researched **Destroyer Blueprints**
- The source exists
- **The source:**
  - **Opinion:**
    - Who: Root
    - Value: more than 100
  - Has researched **Destroyer Blueprints**
  - **Not:** Country flag *"demanded_medium_fleet"* is set

### Effects

- ***Behind the scenes:***
  - Gain Influence -150, Energy Credits -500, Minerals -500
  - **The source:**
    - Apply opinion modifier *"opinion_demanded_medium_fleet"* towards The root scope
    - Set country flag *"demanded_medium_fleet"* (1500 days)
  - Trigger event [STH_dominion_flavour.3022](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3022.md) after 90 days

### Triggers events

- [Requisitioned Fleet Arrives](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3022.md) (`STH_dominion_flavour.3022`)

### Flags set

`demanded_medium_fleet`

## Option 3 of 4: Commission a Large Fleet.

Button text key: `STH_dominion_flavour.3020.c`

**Tooltip:** *Commission a powerful Jem'Hadar Task Force at the \[From.GetName\]'s shipyards, composed of 1 heavy Cruiser, 1 medium Destroyer and 3 light Attack Fighters. This will cause a -30 impact to our relations with the \[From.GetName\], due to the disruption of their economy. This commission will cost us: Influence: -250 Minerals: -750 Energy: -750 The task force will be ready for use in 180 Days in orbit around \[from.Capital.GetName\].* (key `STH_dominion_flavour.3020.c.tooltip`)

### Requires

The option can only be picked if:

- Has researched **Cruiser Blueprints**
- Has Influence: Amount: at least 250
- Has Minerals: Amount: at least 750
- Has Energy Credits: Amount: at least 750
- The source exists
- **The source:**
  - **Opinion:**
    - Who: Root
    - Value: more than 150
  - Has researched **Cruiser Blueprints**
  - **Not:** Country flag *"demanded_big_fleet"* is set

### Effects

- ***Behind the scenes:***
  - Gain Influence -250, Energy Credits -750, Minerals -750
  - **The source:**
    - Apply opinion modifier *"opinion_demanded_big_fleet"* towards The root scope
    - Set country flag *"demanded_big_fleet"* (2100 days)
  - Trigger event [STH_dominion_flavour.3023](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3023.md) after 180 days

### Triggers events

- [Requisitioned Fleet Arrives](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3023.md) (`STH_dominion_flavour.3023`)

### Flags set

`demanded_big_fleet`

## Option 4 of 4: Back.

Button text key: `STH_dominion_flavour.3020.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md)

### Triggers events

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)

## Triggered By (1)

Events that fire this event:

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - via option 2 "Requisition a Fleet from \[from.GetName\]."

## Triggers (4)

Events this event fires:

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - from option 4
- [Requisitioned Fleet Arrives](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3021.md) (`STH_dominion_flavour.3021`) - from option 1
- [Requisitioned Fleet Arrives](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3022.md) (`STH_dominion_flavour.3022`) - from option 2
- [Requisitioned Fleet Arrives](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3023.md) (`STH_dominion_flavour.3023`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- depth 11: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)
- depth 12: [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`)
- depth 13: [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)
- depth 14: [Naval Provisions](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3020.md) (`STH_dominion_flavour.3020`) <- **this event**

## Flags set by this event

`demanded_big_fleet`, `demanded_medium_fleet`, `demanded_small_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
