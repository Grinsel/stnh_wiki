# The Great Link

- **Type:** Event
- **ID:** `STH_dominion_flavour.1010`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1010](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** The Great Link (text key `STH_dominion_flavour.1010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The Solids can not be trusted. A Changeling can be assigned to eliminate and take the place of an enemy leader, where they can work to further \[Root.GetAdj\] interests.

As the years pass, they will gather more intelligence which will be shared on their exfiltration. However, the longer they are in place the greater the risk of their detection.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"LastinfiltrationTarget"* is set
  - Remember this as target *"LastinfiltrationTarget"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **Not:** Country flag *"LastinfiltrationTarget"* is set
  - Remember this as target *"infiltrationTarget1"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Country flag *"LastinfiltrationTarget"* is set
      - Is the same as Target "infiltrationTarget1"
  - Remember this as target *"infiltrationTarget2"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Country flag *"LastinfiltrationTarget"* is set
      - Is the same as Target "infiltrationTarget1"
      - Is the same as Target "infiltrationTarget2"
  - Remember this as target *"infiltrationTarget3"*
- **Pick a random country:**
  - **Where:**
    - Valid Espionage Target: **yes**
    - **None of these:**
      - Country flag *"LastinfiltrationTarget"* is set
      - Is the same as Target "infiltrationTarget1"
      - Is the same as Target "infiltrationTarget2"
      - Is the same as Target "infiltrationTarget3"
  - Remember this as target *"infiltrationTarget4"*

## Options (7)

1. Target \[LastinfiltrationTarget.GetName\].
2. Target \[infiltrationTarget1.GetName\].
3. Target \[infiltrationTarget2.GetName\].
4. Target \[infiltrationTarget3.GetName\].
5. Target \[infiltrationTarget4.GetName\].
6. Revise List.
7. Back.

## Option 1 of 7: Target \[LastinfiltrationTarget.GetName\].

Button text key: `STH_dominion_flavour.1010.a`

### Requires

The option can only be picked if:

- Target "LastinfiltrationTarget" exists

### Shows if

The option is only shown if:

- Target "LastinfiltrationTarget" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"LastinfiltrationTarget"* is set
    - Remove country flag *"LastinfiltrationTarget"*
  - **Target "LastinfiltrationTarget":**
    - Set country flag *"LastinfiltrationTarget"*
  - Trigger event [STH_dominion_flavour.1011](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md) (`STH_dominion_flavour.1011`)

### Flags set

`LastinfiltrationTarget`

## Option 2 of 7: Target \[infiltrationTarget1.GetName\].

Button text key: `STH_dominion_flavour.1010.b`

### Requires

The option can only be picked if:

- Target "infiltrationTarget1" exists

### Shows if

The option is only shown if:

- Target "infiltrationTarget1" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"LastinfiltrationTarget"* is set
    - Remove country flag *"LastinfiltrationTarget"*
  - **Target "infiltrationTarget1":**
    - Set country flag *"LastinfiltrationTarget"*
  - Trigger event [STH_dominion_flavour.1011](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md) (`STH_dominion_flavour.1011`)

### Flags set

`LastinfiltrationTarget`

## Option 3 of 7: Target \[infiltrationTarget2.GetName\].

Button text key: `STH_dominion_flavour.1010.c`

### Requires

The option can only be picked if:

- Target "infiltrationTarget2" exists

### Shows if

The option is only shown if:

- Target "infiltrationTarget2" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"LastinfiltrationTarget"* is set
    - Remove country flag *"LastinfiltrationTarget"*
  - **Target "infiltrationTarget2":**
    - Set country flag *"LastinfiltrationTarget"*
  - Trigger event [STH_dominion_flavour.1011](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md) (`STH_dominion_flavour.1011`)

### Flags set

`LastinfiltrationTarget`

## Option 4 of 7: Target \[infiltrationTarget3.GetName\].

Button text key: `STH_dominion_flavour.1010.d`

### Requires

The option can only be picked if:

- Target "infiltrationTarget3" exists

### Shows if

The option is only shown if:

- Target "infiltrationTarget3" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"LastinfiltrationTarget"* is set
    - Remove country flag *"LastinfiltrationTarget"*
  - **Target "infiltrationTarget3":**
    - Set country flag *"LastinfiltrationTarget"*
  - Trigger event [STH_dominion_flavour.1011](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md) (`STH_dominion_flavour.1011`)

### Flags set

`LastinfiltrationTarget`

## Option 5 of 7: Target \[infiltrationTarget4.GetName\].

Button text key: `STH_dominion_flavour.1010.e`

### Requires

The option can only be picked if:

- Target "infiltrationTarget4" exists

### Shows if

The option is only shown if:

- Target "infiltrationTarget4" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"LastinfiltrationTarget"* is set
    - Remove country flag *"LastinfiltrationTarget"*
  - **Target "infiltrationTarget4":**
    - Set country flag *"LastinfiltrationTarget"*
  - Trigger event [STH_dominion_flavour.1011](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md) (`STH_dominion_flavour.1011`)

### Flags set

`LastinfiltrationTarget`

## Option 6 of 7: Revise List.

Button text key: `STH_dominion_flavour.1010.y`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1010](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md) (`STH_dominion_flavour.1010`)

## Option 7 of 7: Back.

Button text key: `STH_dominion_flavour.1010.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)

## Triggered By (3)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - via option 1 "Replace a Solid leader."
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md) (`STH_dominion_flavour.1010`) - via option 6 "Revise List."
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md) (`STH_dominion_flavour.1011`) - via option 6 "Back."

## Triggers (3)

Events this event fires:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - from option 7
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md) (`STH_dominion_flavour.1010`) - from option 6
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md) (`STH_dominion_flavour.1011`) - from option 1, option 2, option 3, option 4, option 5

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
- depth 12: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1010.md) (`STH_dominion_flavour.1010`) <- **this event**

## Flags set by this event

`LastinfiltrationTarget`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
