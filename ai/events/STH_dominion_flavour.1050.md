# The Great Link

- **Type:** Event
- **ID:** `STH_dominion_flavour.1050`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1050](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1050)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** The Great Link (text key `STH_dominion_flavour.1050.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

By recalling assets embedded in enemy empires, we are able to gather more intelligence than would be available through methods which would normally be employed to preserve said asset's cover.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - **For any owned leader where:**
      - Leader flag *"changeling_infiltrator_for:@Root"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"changeling_infiltrator_for:@Root"* is set
    - Remember this as target *"exfiltrationTarget1"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - **For any owned leader where:**
      - Leader flag *"changeling_infiltrator_for:@Root"* is set
      - **Not:** Is the same as Target "exfiltrationTarget1"
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"changeling_infiltrator_for:@Root"* is set
      - **Not:** Is the same as Target "exfiltrationTarget1"
    - Remember this as target *"exfiltrationTarget2"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - **For any owned leader where:**
      - Leader flag *"changeling_infiltrator_for:@Root"* is set
      - **Not:** Is the same as Target "exfiltrationTarget1"
      - **Not:** Is the same as Target "exfiltrationTarget2"
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"changeling_infiltrator_for:@Root"* is set
      - **Not:** Is the same as Target "exfiltrationTarget1"
      - **Not:** Is the same as Target "exfiltrationTarget2"
    - Remember this as target *"exfiltrationTarget3"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - **For any owned leader where:**
      - Leader flag *"changeling_infiltrator_for:@Root"* is set
      - **Not:** Is the same as Target "exfiltrationTarget1"
      - **Not:** Is the same as Target "exfiltrationTarget2"
      - **Not:** Is the same as Target "exfiltrationTarget3"
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"changeling_infiltrator_for:@Root"* is set
      - **Not:** Is the same as Target "exfiltrationTarget1"
      - **Not:** Is the same as Target "exfiltrationTarget2"
      - **Not:** Is the same as Target "exfiltrationTarget3"
    - Remember this as target *"exfiltrationTarget4"*

## Options (6)

1. Exfiltrate \[exfiltrationTarget1.GetName\] from \[exfiltrationTarget1.Owner.GetName\]. (\[exfiltrationTarget1.GetTitle\])
2. Exfiltrate \[exfiltrationTarget2.GetName\] from \[exfiltrationTarget2.Owner.GetName\]. (\[exfiltrationTarget2.GetTitle\])
3. Exfiltrate \[exfiltrationTarget3.GetName\] from \[exfiltrationTarget3.Owner.GetName\]. (\[exfiltrationTarget3.GetTitle\])
4. Exfiltrate \[exfiltrationTarget4.GetName\] from \[exfiltrationTarget4.Owner.GetName\]. (\[exfiltrationTarget4.GetTitle\])
5. Revise List.
6. Back.

## Option 1 of 6: Exfiltrate \[exfiltrationTarget1.GetName\] from \[exfiltrationTarget1.Owner.GetName\]. (\[exfiltrationTarget1.GetTitle\])

Button text key: `STH_dominion_flavour.1050.a`

### Requires

The option can only be picked if:

- Target "exfiltrationTarget1" exists

### Shows if

The option is only shown if:

- Target "exfiltrationTarget1" exists

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1052](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1052.md)
  - **Target "exfiltrationTarget1.owner":**
    - Trigger event [STH_dominion_flavour.1051](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1051.md) after 7 days

### Triggers events

- [Missing Leader](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1051.md) (`STH_dominion_flavour.1051`)
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1052.md) (`STH_dominion_flavour.1052`)

## Option 2 of 6: Exfiltrate \[exfiltrationTarget2.GetName\] from \[exfiltrationTarget2.Owner.GetName\]. (\[exfiltrationTarget2.GetTitle\])

Button text key: `STH_dominion_flavour.1050.b`

### Requires

The option can only be picked if:

- Target "exfiltrationTarget2" exists

### Shows if

The option is only shown if:

- Target "exfiltrationTarget2" exists

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1052](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1052.md)
  - **Target "exfiltrationTarget2.owner":**
    - Trigger event [STH_dominion_flavour.1051](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1051.md) after 7 days

### Triggers events

- [Missing Leader](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1051.md) (`STH_dominion_flavour.1051`)
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1052.md) (`STH_dominion_flavour.1052`)

## Option 3 of 6: Exfiltrate \[exfiltrationTarget3.GetName\] from \[exfiltrationTarget3.Owner.GetName\]. (\[exfiltrationTarget3.GetTitle\])

Button text key: `STH_dominion_flavour.1050.c`

### Requires

The option can only be picked if:

- Target "exfiltrationTarget3" exists

### Shows if

The option is only shown if:

- Target "exfiltrationTarget3" exists

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1052](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1052.md)
  - **Target "exfiltrationTarget3.owner":**
    - Trigger event [STH_dominion_flavour.1051](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1051.md) after 7 days

### Triggers events

- [Missing Leader](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1051.md) (`STH_dominion_flavour.1051`)
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1052.md) (`STH_dominion_flavour.1052`)

## Option 4 of 6: Exfiltrate \[exfiltrationTarget4.GetName\] from \[exfiltrationTarget4.Owner.GetName\]. (\[exfiltrationTarget4.GetTitle\])

Button text key: `STH_dominion_flavour.1050.d`

### Requires

The option can only be picked if:

- Target "exfiltrationTarget4" exists

### Shows if

The option is only shown if:

- Target "exfiltrationTarget4" exists

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1052](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1052.md)
  - **Target "exfiltrationTarget4.owner":**
    - Trigger event [STH_dominion_flavour.1051](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1051.md) after 7 days

### Triggers events

- [Missing Leader](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1051.md) (`STH_dominion_flavour.1051`)
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1052.md) (`STH_dominion_flavour.1052`)

## Option 5 of 6: Revise List.

Button text key: `STH_dominion_flavour.1050.y`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1050](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1050.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1050.md) (`STH_dominion_flavour.1050`)

## Option 6 of 6: Back.

Button text key: `STH_dominion_flavour.1050.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)

## Triggered By (2)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - via option 3 "Recall a Changeling Infiltrator."
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1050.md) (`STH_dominion_flavour.1050`) - via option 5 "Revise List."

## Triggers (4)

Events this event fires:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - from option 6
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1050.md) (`STH_dominion_flavour.1050`) - from option 5
- [Missing Leader](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1051.md) (`STH_dominion_flavour.1051`) - from option 1, option 2, option 3, option 4
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1052.md) (`STH_dominion_flavour.1052`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 12: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1050.md) (`STH_dominion_flavour.1050`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
