# The Great Link

- **Type:** Event
- **ID:** `STH_dominion_flavour.1011`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1011](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** The Great Link (text key `STH_dominion_flavour.1011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

Some Solids are better guarded than others, affecting our ability to successfully place an infiltrator. Replacing a military leader, such as an Admiral or General, will provide opportunities to damage their fleets and armies in combat.

Turned Governers will attempt to mismanage their worlds and raise unrest while Scientists will slow research efforts.

Replacing the enemy empire's Ruler will build trust between that empire towards \[Root.GetAdj\] interests, making our diplomatic efforts far more likely to prevail.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Options (6)

1. Target Admiral. (Easy)
2. Target General. (Easy)
3. Target Governor. (Average)
4. Target Scientist. (Average)
5. Target \[From.GetRulerTitle\]. (Hard)
6. Back.

## Option 1 of 6: Target Admiral. (Easy)

Button text key: `STH_dominion_flavour.1011.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 30
- The source exists
- **The source:**
  - **For any owned leader where:**
    - Is Stnh Commander: **yes**
    - **Not:** Leader flag *"changeling_infiltrator"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1012](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1012.md)
- Tiny Fixed Influence Cost: **yes**

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1012.md) (`STH_dominion_flavour.1012`)

## Option 2 of 6: Target General. (Easy)

Button text key: `STH_dominion_flavour.1011.b`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 30
- The source exists
- **The source:**
  - **For any owned leader where:**
    - Is Military Leader: **yes**
    - **Not:** Leader flag *"changeling_infiltrator"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1013](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1013.md)
- Tiny Fixed Influence Cost: **yes**

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1013.md) (`STH_dominion_flavour.1013`)

## Option 3 of 6: Target Governor. (Average)

Button text key: `STH_dominion_flavour.1011.c`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 40
- The source exists
- **The source:**
  - **For any owned leader where:**
    - Leader Class: Official
    - **Not:** Leader flag *"changeling_infiltrator"* is set
- Has Active Tradition: Founder's Will

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1014](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1014.md)
- Small Fixed Influence Cost: **yes**

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1014.md) (`STH_dominion_flavour.1014`)

## Option 4 of 6: Target Scientist. (Average)

Button text key: `STH_dominion_flavour.1011.d`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 40
- The source exists
- **The source:**
  - **For any owned leader where:**
    - Leader Class: Scientist
    - **Not:** Leader flag *"changeling_infiltrator"* is set
- Has Active Tradition: Founder's Will

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1015](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1015.md)
- Small Fixed Influence Cost: **yes**

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1015.md) (`STH_dominion_flavour.1015`)

## Option 5 of 6: Target \[From.GetRulerTitle\]. (Hard)

Button text key: `STH_dominion_flavour.1011.e`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 100
- The source exists
- **The source:**
  - **For any owned leader where:**
    - Is the ruler
    - **Not:** Leader flag *"changeling_infiltrator"* is set
- Has Active Tradition: An Enduring Dominion

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1016](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1016.md)
- Medium Fixed Influence Cost: **yes**

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1016.md) (`STH_dominion_flavour.1016`)

## Option 6 of 6: Back.

Button text key: `STH_dominion_flavour.1011.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1010](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md) (`STH_dominion_flavour.1010`)

## Triggered By (1)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md) (`STH_dominion_flavour.1010`) - via option 1 "Target \[LastinfiltrationTarget.GetName\].", option 2 "Target \[infiltrationTarget1.GetName\].", option 3 "Target \[infiltrationTarget2.GetName\].", option 4 "Target \[infiltrationTarget3.GetName\].", option 5 "Target \[infiltrationTarget4.GetName\]."

## Triggers (6)

Events this event fires:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md) (`STH_dominion_flavour.1010`) - from option 6
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1012.md) (`STH_dominion_flavour.1012`) - from option 1
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1013.md) (`STH_dominion_flavour.1013`) - from option 2
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1014.md) (`STH_dominion_flavour.1014`) - from option 3
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1015.md) (`STH_dominion_flavour.1015`) - from option 4
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1016.md) (`STH_dominion_flavour.1016`) - from option 5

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
- depth 12: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md) (`STH_dominion_flavour.1010`)
- depth 13: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md) (`STH_dominion_flavour.1011`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
