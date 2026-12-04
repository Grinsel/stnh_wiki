# On the Subject of Solids

- **Type:** Event
- **ID:** `STH_dominion_flavour.3000`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3000](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** On the Subject of Solids (text key `STH_dominion_flavour.3000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The ebb and flow of our great dominion is like a tide that washes over the empires of the solid. Our loyal Vorta administrators try once again to bring up the matter of our Solid citizens. So many needs and wants, minutiae of logistics, supplies of foods, medicine and blankets, reports upon reports from every corner of our vast Dominion. We drown in the details. How has it come to this, that in our need to protect ourselves from the solid we end up caring for their wellbeing?

Afters hours of deliberation, the Great Link agrees however that something must be done about one of our subject members.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"LastDemandTarget"* is set
  - Remember this as target *"LastDemandTarget"*
  - Set country flag *"LastDemandTarget"* (10 days)
- **Pick a random country:**
  - **Where:**
    - Is Dominion Member: **yes**
    - Is a normal country
    - **None of these:**
      - Country flag *"LastDemandTarget"* is set
  - Remember this as target *"dominionMember1"*
  - Set country flag *"dominionMember1"* (10 days)
- **Pick a random country:**
  - **Where:**
    - Is Dominion Member: **yes**
    - Is a normal country
    - **None of these:**
      - Country flag *"LastDemandTarget"* is set
      - Country flag *"dominionMember1"* is set
  - Remember this as target *"dominionMember2"*
  - Set country flag *"dominionMember2"* (10 days)
- **Pick a random country:**
  - **Where:**
    - Is Dominion Member: **yes**
    - Is a normal country
    - **None of these:**
      - Country flag *"dominionMember1"* is set
      - Country flag *"dominionMember2"* is set
      - Country flag *"LastDemandTarget"* is set
  - Remember this as target *"dominionMember3"*
  - Set country flag *"dominionMember3"* (10 days)
- **Pick a random country:**
  - **Where:**
    - Is Dominion Member: **yes**
    - Is a normal country
    - **None of these:**
      - Country flag *"dominionMember1"* is set
      - Country flag *"dominionMember2"* is set
      - Country flag *"dominionMember3"* is set
      - Country flag *"LastDemandTarget"* is set
  - Remember this as target *"dominionMember4"*
  - Set country flag *"dominionMember4"* (10 days)
- **Pick a random country:**
  - **Where:**
    - Is Dominion Member: **yes**
    - Is a normal country
    - **None of these:**
      - Country flag *"dominionMember1"* is set
      - Country flag *"dominionMember2"* is set
      - Country flag *"dominionMember3"* is set
      - Country flag *"dominionMember4"* is set
      - Country flag *"LastDemandTarget"* is set
  - Remember this as target *"dominionMember5"*
  - Set country flag *"dominionMember5"* (10 days)
- **Pick a random country:**
  - **Where:**
    - Is Dominion Member: **yes**
    - Is a normal country
    - **None of these:**
      - Country flag *"dominionMember1"* is set
      - Country flag *"dominionMember2"* is set
      - Country flag *"dominionMember3"* is set
      - Country flag *"dominionMember4"* is set
      - Country flag *"dominionMember5"* is set
      - Country flag *"LastDemandTarget"* is set
  - Remember this as target *"dominionMember6"*
  - Set country flag *"dominionMember6"* (10 days)

## Options (9)

1. Target \[LastDemandTarget.GetName\].
2. Target \[dominionMember1.GetName\].
3. Target \[dominionMember2.GetName\].
4. Target \[dominionMember3.GetName\].
5. Target \[dominionMember4.GetName\].
6. Target \[dominionMember5.GetName\].
7. Target \[dominionMember6.GetName\].
8. Revise List.
9. Back.

## Option 1 of 9: Target \[LastDemandTarget.GetName\].

Button text key: `STH_dominion_flavour.3000.a`

### Requires

The option can only be picked if:

- Target "LastDemandTarget" exists

### Shows if

The option is only shown if:

- Target "LastDemandTarget" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"LastDemandTarget"* is set
    - Remove country flag *"LastDemandTarget"*
  - **Target "LastDemandTarget":**
    - Set country flag *"LastDemandTarget"*
  - Trigger event [STH_dominion_flavour.3001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md)

### Triggers events

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)

### Flags set

`LastDemandTarget`

## Option 2 of 9: Target \[dominionMember1.GetName\].

Button text key: `STH_dominion_flavour.3000.b`

### Requires

The option can only be picked if:

- Target "dominionMember1" exists

### Shows if

The option is only shown if:

- Target "dominionMember1" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"LastDemandTarget"* is set
    - Remove country flag *"LastDemandTarget"*
  - **Target "dominionMember1":**
    - Set country flag *"LastDemandTarget"*
  - Trigger event [STH_dominion_flavour.3001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md)

### Triggers events

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)

### Flags set

`LastDemandTarget`

## Option 3 of 9: Target \[dominionMember2.GetName\].

Button text key: `STH_dominion_flavour.3000.c`

### Requires

The option can only be picked if:

- Target "dominionMember2" exists

### Shows if

The option is only shown if:

- Target "dominionMember2" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"LastDemandTarget"* is set
    - Remove country flag *"LastDemandTarget"*
  - **Target "dominionMember2":**
    - Set country flag *"LastDemandTarget"*
  - Trigger event [STH_dominion_flavour.3001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md)

### Triggers events

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)

### Flags set

`LastDemandTarget`

## Option 4 of 9: Target \[dominionMember3.GetName\].

Button text key: `STH_dominion_flavour.3000.d`

### Requires

The option can only be picked if:

- Target "dominionMember3" exists

### Shows if

The option is only shown if:

- Target "dominionMember3" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"LastDemandTarget"* is set
    - Remove country flag *"LastDemandTarget"*
  - **Target "dominionMember3":**
    - Set country flag *"LastDemandTarget"*
  - Trigger event [STH_dominion_flavour.3001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md)

### Triggers events

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)

### Flags set

`LastDemandTarget`

## Option 5 of 9: Target \[dominionMember4.GetName\].

Button text key: `STH_dominion_flavour.3000.e`

### Requires

The option can only be picked if:

- Target "dominionMember4" exists

### Shows if

The option is only shown if:

- Target "dominionMember4" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"LastDemandTarget"* is set
    - Remove country flag *"LastDemandTarget"*
  - **Target "dominionMember4":**
    - Set country flag *"LastDemandTarget"*
  - Trigger event [STH_dominion_flavour.3001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md)

### Triggers events

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)

### Flags set

`LastDemandTarget`

## Option 6 of 9: Target \[dominionMember5.GetName\].

Button text key: `STH_dominion_flavour.3000.f`

### Requires

The option can only be picked if:

- Target "dominionMember5" exists

### Shows if

The option is only shown if:

- Target "dominionMember5" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"LastDemandTarget"* is set
    - Remove country flag *"LastDemandTarget"*
  - **Target "dominionMember5":**
    - Set country flag *"LastDemandTarget"*
  - Trigger event [STH_dominion_flavour.3001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md)

### Triggers events

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)

### Flags set

`LastDemandTarget`

## Option 7 of 9: Target \[dominionMember6.GetName\].

Button text key: `STH_dominion_flavour.3000.g`

### Requires

The option can only be picked if:

- Target "dominionMember6" exists

### Shows if

The option is only shown if:

- Target "dominionMember6" exists

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"LastDemandTarget"* is set
    - Remove country flag *"LastDemandTarget"*
  - **Target "dominionMember6":**
    - Set country flag *"LastDemandTarget"*
  - Trigger event [STH_dominion_flavour.3001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md)

### Triggers events

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)

### Flags set

`LastDemandTarget`

## Option 8 of 9: Revise List.

Button text key: `STH_dominion_flavour.3000.y`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3000](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md)

### Triggers events

- [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`)

## Option 9 of 9: Back.

Button text key: `STH_dominion_flavour.3000.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.1001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md)

### Triggers events

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)

## Triggered By (4)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - via option 5 "Engage with Member States."
- [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`) - via option 8 "Revise List."
- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - via option 7 "Back."
- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.4000.md) (`STH_dominion_flavour.4000`) - via option 5 "Back."

## Triggers (3)

Events this event fires:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - from option 9
- [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`) - from option 8
- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7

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
- depth 12: [On the Subject of Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3000.md) (`STH_dominion_flavour.3000`) <- **this event**

## Flags set by this event

`dominionMember1`, `dominionMember2`, `dominionMember3`, `dominionMember4`, `dominionMember5`, `dominionMember6`, `LastDemandTarget`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
