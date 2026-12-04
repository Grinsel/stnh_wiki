# Solid Administration

- **Type:** Event
- **ID:** `STH_dominion_flavour.3001`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3001](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Solid Administration (text key `STH_dominion_flavour.3001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

Gross Domestic Product. Urban Centers. Relocation of populations. How the Vorta love their numbers and statistics. They have compiled a careful list of suggestions on what to do on every possible matter to do with the \[From.GetName\] - ranging from friendly policies to forceful demands.

Gently, timidly, they caution that even the looming threat of the Jem'Hadar troops will not be enough to make our every demand felt. The segment that is on land, conversing with the Vorta, feels warmth and affection toward the simple creatures, but soon it fades away, as does the warning. The caution remains however; we will never forget the danger Solids can present.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Options (7)

1. Demand Tribute from \[from.GetName\].
2. Requisition a Fleet from \[from.GetName\].
3. Demand Planet from \[from.GetName\].
4. Demand Deconstruction of Outpost Stations.
5. Initiate Propaganda Campaign.
6. Leader Expeditions to \[from.GetName\].
7. Back.

## Option 1 of 7: Demand Tribute from \[from.GetName\].

Button text key: `STH_dominion_flavour.3001.a`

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
  - Trigger event [STH_dominion_flavour.3010](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3010.md)

### Triggers events

- [Solid Tribute](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3010.md) (`STH_dominion_flavour.3010`)

## Option 2 of 7: Requisition a Fleet from \[from.GetName\].

Button text key: `STH_dominion_flavour.3001.b`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 75
- Has Active Tradition: An Enduring Dominion
- The source exists
- **The source:**
  - **Opinion:**
    - Who: Root
    - Value: more than 75

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3020](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3020.md)

### Triggers events

- [Naval Provisions](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3020.md) (`STH_dominion_flavour.3020`)

## Option 3 of 7: Demand Planet from \[from.GetName\].

Button text key: `STH_dominion_flavour.3001.c`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 300
- Has Active Tradition: An Enduring Dominion
- The source exists
- **The source:**
  - **Opinion:**
    - Who: Root
    - Value: more than 150

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3030](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3030.md)

### Triggers events

- [Assuming Direct Control](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3030.md) (`STH_dominion_flavour.3030`)

## Option 4 of 7: Demand Deconstruction of Outpost Stations.

Button text key: `STH_dominion_flavour.3001.f`

### Shows if

The option is only shown if:

- The source exists
- **The source:**
  - **For any system within borders where:**
    - starbase exists
    - **None of the following:**
      - **Any System Planet:**
        - Is a colony
    - **Starbase:**
      - Has Starbase Size: Outpost

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3060](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3060.md)

### Triggers events

- [Solid Frontiers](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3060.md) (`STH_dominion_flavour.3060`)

## Option 5 of 7: Initiate Propaganda Campaign.

Button text key: `STH_dominion_flavour.3001.d`

### Shows if

The option is only shown if:

- The source exists
- **The source:**
  - Is AI-controlled

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3040](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3040.md)

### Triggers events

- [Targeted Propaganda](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3040.md) (`STH_dominion_flavour.3040`)

## Option 6 of 7: Leader Expeditions to \[from.GetName\].

Button text key: `STH_dominion_flavour.3001.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3050](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md)

### Triggers events

- [A Solid Cog](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md) (`STH_dominion_flavour.3050`)

## Option 7 of 7: Back.

Button text key: `STH_dominion_flavour.3001.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3000](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md)

### Triggers events

- [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`)

## Triggered By (7)

Events that fire this event:

- [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`) - via option 1 "Target \[LastDemandTarget.GetName\].", option 2 "Target \[dominionMember1.GetName\].", option 3 "Target \[dominionMember2.GetName\].", option 4 "Target \[dominionMember3.GetName\].", option 5 "Target \[dominionMember4.GetName\].", option 6 "Target \[dominionMember5.GetName\].", option 7 "Target \[dominionMember6.GetName\]."
- [Solid Tribute](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3010.md) (`STH_dominion_flavour.3010`) - via option 4 "Back."
- [Naval Provisions](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3020.md) (`STH_dominion_flavour.3020`) - via option 4 "Back."
- [Assuming Direct Control](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3030.md) (`STH_dominion_flavour.3030`) - via option 9 "Back."
- [Targeted Propaganda](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3040.md) (`STH_dominion_flavour.3040`) - via option 5 "Back."
- [A Solid Cog](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md) (`STH_dominion_flavour.3050`) - via option 11 "Back."
- [Solid Frontiers](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3060.md) (`STH_dominion_flavour.3060`) - via option 6 "Back."

## Triggers (7)

Events this event fires:

- [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`) - from option 7
- [Solid Tribute](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3010.md) (`STH_dominion_flavour.3010`) - from option 1
- [Naval Provisions](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3020.md) (`STH_dominion_flavour.3020`) - from option 2
- [Assuming Direct Control](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3030.md) (`STH_dominion_flavour.3030`) - from option 3
- [Targeted Propaganda](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3040.md) (`STH_dominion_flavour.3040`) - from option 5
- [A Solid Cog](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3050.md) (`STH_dominion_flavour.3050`) - from option 6
- [Solid Frontiers](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3060.md) (`STH_dominion_flavour.3060`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 13: [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
