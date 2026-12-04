# Targeted Propaganda

- **Type:** Event
- **ID:** `STH_dominion_flavour.3040`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3040](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3040)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Targeted Propaganda (text key `STH_dominion_flavour.3040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The Vorta treasurers purse their lips and frown - they are used to collecting taxes and tributes, exploiting the population of the \[From.GetName\], not spending valuable assets on subjects. To them, loyalty comes easily, ingrained to their very genes. Still, they do understand the value of targeted propaganda, and the Great Link feels there is a need to improve our relations with the \[From.GetName\]. Crowd opinion optimization engineers are already laying the foundation to a multi-tier social campaign that will ensure our citizens opinion of the Founders will improve markedly.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Options (5)

1. Finance a Small-scale Propaganda Campaign.
2. Finance a Medium-scale Propaganda Campaign.
3. Finance a Large Propaganda Campaign.
4. Finance a Substantial Propaganda Campaign.
5. Back.

## Option 1 of 5: Finance a Small-scale Propaganda Campaign.

Button text key: `STH_dominion_flavour.3040.a`

**Tooltip:** *Invest a relatively small amount of resources, expending 300 Minerals and Energy to temporarily improve relations by +25 with \[From.GetName\].* (key `STH_dominion_flavour.3040.a.tooltip`)

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 300
- Has Minerals: Amount: at least 300
- The source exists

### Effects

- ***Behind the scenes:***
  - Gain Energy Credits -300, Minerals -300
  - **The source:**
    - Apply opinion modifier *"opinion_low_propaganda"* towards The root scope

## Option 2 of 5: Finance a Medium-scale Propaganda Campaign.

Button text key: `STH_dominion_flavour.3040.b`

**Tooltip:** *Invest a relatively moderate amount of resources, expending 650 Minerals and Energy to temporarily improve relations by +50 with \[From.GetName\].* (key `STH_dominion_flavour.3040.b.tooltip`)

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 650
- Has Minerals: Amount: at least 650
- The source exists

### Effects

- ***Behind the scenes:***
  - Gain Energy Credits -650, Minerals -650
  - **The source:**
    - Apply opinion modifier *"opinion_medium_propaganda"* towards The root scope

## Option 3 of 5: Finance a Large Propaganda Campaign.

Button text key: `STH_dominion_flavour.3040.c`

**Tooltip:** *Invest a relatively large amount of resources, expending 1000 Minerals and Energy to temporarily improve relations by +75 with \[From.GetName\].* (key `STH_dominion_flavour.3040.c.tooltip`)

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 1000
- Has Minerals: Amount: at least 1000
- The source exists

### Effects

- ***Behind the scenes:***
  - Gain Energy Credits -1000, Minerals -1000
  - **The source:**
    - Apply opinion modifier *"opinion_high_propaganda"* towards The root scope

## Option 4 of 5: Finance a Substantial Propaganda Campaign.

Button text key: `STH_dominion_flavour.3040.d`

**Tooltip:** *Invest a significant amount of resources, expending 1500 Minerals and Energy to temporarily improve relations by +100 with \[From.GetName\].* (key `STH_dominion_flavour.3040.d.tooltip`)

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 1500
- Has Minerals: Amount: at least 1500
- The source exists

### Effects

- ***Behind the scenes:***
  - Gain Energy Credits -1500, Minerals -1500
  - **The source:**
    - Apply opinion modifier *"opinion_very_high_propaganda"* towards The root scope

## Option 5 of 5: Back.

Button text key: `STH_dominion_flavour.3040.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md)

### Triggers events

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)

## Triggered By (1)

Events that fire this event:

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - via option 5 "Initiate Propaganda Campaign."

## Triggers (1)

Events this event fires:

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - from option 5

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
- depth 14: [Targeted Propaganda](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3040.md) (`STH_dominion_flavour.3040`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
