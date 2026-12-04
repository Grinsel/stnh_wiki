# Solid Tribute

- **Type:** Event
- **ID:** `STH_dominion_flavour.3010`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3010](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Solid Tribute (text key `STH_dominion_flavour.3010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The Link does not care about goods and trinkets, but the material wealth of the Dominion is required to maintain the Jem'Hadar fleets and armies. In exchange, we provide order and stability to our Solids, and all we require is a meagre tax.

At times, however, it is not enough - and more material is needed. We push aside the warnings and cautions of the Vorta - we know fully well that the Solids have it in them to provide more. We only need to know where to push.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Options (4)

1. Demand a Small Tribute.
2. Demand a Moderate Tribute.
3. Demand a Large Tribute.
4. Back.

## Option 1 of 4: Demand a Small Tribute.

Button text key: `STH_dominion_flavour.3010.a`

**Tooltip:** *Demand a small modest tribute from \[From.GetName\], a shipment of raw materials and dilithium crystals equal to 100 Minerals and Energy units. This will slightly damage our relations, causing a temporary -12 opinion modifier and costs -25 points of Influence.* (key `STH_dominion_flavour.3010.a.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 25
- The source exists
- **The source:**
  - Has Energy Credits: Amount: at least 100
  - Has Minerals: Amount: at least 100
  - **Opinion:**
    - Who: Root
    - Value: more than 25

### Effects

- ***Behind the scenes:***
  - Gain Influence -25, Energy Credits +100, Minerals +100
  - **The source:**
    - Gain Energy Credits -100, Minerals -100
    - Apply opinion modifier *"opinion_demanded_low_tribute"* towards The root scope

## Option 2 of 4: Demand a Moderate Tribute.

Button text key: `STH_dominion_flavour.3010.b`

**Tooltip:** *Demand a moderate tribute from \[From.GetName\], a shipment of raw materials and dilithium crystals equal to 250 Minerals and Energy units. This will damage our relations, causing a temporary -25 opinion modifier and costs -50 points of Influence.* (key `STH_dominion_flavour.3010.b.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 50
- The source exists
- **The source:**
  - Has Energy Credits: Amount: at least 250
  - Has Minerals: Amount: at least 250
  - **Opinion:**
    - Who: Root
    - Value: more than 50

### Effects

- ***Behind the scenes:***
  - Gain Influence -50, Energy Credits +250, Minerals +250
  - **The source:**
    - Gain Energy Credits -250, Minerals -250
    - Apply opinion modifier *"opinion_demanded_medium_tribute"* towards The root scope

## Option 3 of 4: Demand a Large Tribute.

Button text key: `STH_dominion_flavour.3010.c`

**Tooltip:** *Demand a significantly large tribute from \[From.GetName\], a shipment of raw materials and dilithium crystals equal to 500 Minerals and Energy units. This will greatly damage our relations, causing a temporary -50 opinion modifier and costs -75 points of Influence.* (key `STH_dominion_flavour.3010.c.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 75
- The source exists
- **The source:**
  - Has Energy Credits: Amount: at least 500
  - Has Minerals: Amount: at least 500
  - **Opinion:**
    - Who: Root
    - Value: more than 75

### Effects

- ***Behind the scenes:***
  - Gain Influence -75, Energy Credits +500, Minerals +500
  - **The source:**
    - Gain Energy Credits -500, Minerals -500
    - Apply opinion modifier *"opinion_demanded_high_tribute"* towards The root scope

## Option 4 of 4: Back.

Button text key: `STH_dominion_flavour.3010.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md)

### Triggers events

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)

## Triggered By (1)

Events that fire this event:

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - via option 1 "Demand Tribute from \[from.GetName\]."

## Triggers (1)

Events this event fires:

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - from option 4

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
- depth 14: [Solid Tribute](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3010.md) (`STH_dominion_flavour.3010`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
