# Rivals

- **Type:** Event
- **ID:** `STH_policy.33`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.33](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.33)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Rivals (text key `STH_policy.33.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Over the years we have managed to create rivalries and whilst we have nothing to fear from these empires our diplomatic services are urging us to put some of this bad blood behind us and look to put an end to these ongoing rivalries.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Neighbor Country:**
  - **Where:**
    - Is Rival: Root
  - Remember this as target *"poorRival1"*
- **Random Neighbor Country:**
  - **Where:**
    - **Not:** Is the same as Target "poorRival1"
    - Is Rival: Root
  - Remember this as target *"poorRival2"*
- **Random Relation:**
  - **Where:**
    - **None of these:**
      - Is the same as Target "poorRival1"
      - Is the same as Target "poorRival2"
    - Is Rival: Root
  - Remember this as target *"poorRival3"*
- **Random Relation:**
  - **Where:**
    - **None of these:**
      - Is the same as Target "poorRival1"
      - Is the same as Target "poorRival2"
      - Is the same as Target "poorRival3"
    - Is Rival: Root
  - Remember this as target *"poorRival4"*

## Options (6)

1. \[poorRival1.GetName\].
2. \[poorRival2.GetName\].
3. \[poorRival3.GetName\].
4. \[poorRival4.GetName\].
5. Revise List.
6. Back.

## Option 1 of 6: \[poorRival1.GetName\].

Button text key: `STH_policy.33.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 325

### Shows if

The option is only shown if:

- Target "poorRival1" exists

### Effects

- Gain Unity -325
- **Target "poorRival1":**
  - Trigger event [STH_policy.34](https://www.stnewhorizons.org/ai/events/STH_policy.34.md) after 1 days

### Triggers events

- [Incoming Communications](https://www.stnewhorizons.org/ai/events/STH_policy.34.md) (`STH_policy.34`)

## Option 2 of 6: \[poorRival2.GetName\].

Button text key: `STH_policy.33.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 325

### Shows if

The option is only shown if:

- Target "poorRival2" exists

### Effects

- Gain Unity -325
- **Target "poorRival2":**
  - Trigger event [STH_policy.34](https://www.stnewhorizons.org/ai/events/STH_policy.34.md) after 1 days

### Triggers events

- [Incoming Communications](https://www.stnewhorizons.org/ai/events/STH_policy.34.md) (`STH_policy.34`)

## Option 3 of 6: \[poorRival3.GetName\].

Button text key: `STH_policy.33.c`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 325

### Shows if

The option is only shown if:

- Target "poorRival3" exists

### Effects

- Gain Unity -325
- **Target "poorRival3":**
  - Trigger event [STH_policy.34](https://www.stnewhorizons.org/ai/events/STH_policy.34.md) after 1 days

### Triggers events

- [Incoming Communications](https://www.stnewhorizons.org/ai/events/STH_policy.34.md) (`STH_policy.34`)

## Option 4 of 6: \[poorRival4.GetName\].

Button text key: `STH_policy.33.d`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 325

### Shows if

The option is only shown if:

- Target "poorRival4" exists

### Effects

- Gain Unity -325
- **Target "poorRival4":**
  - Trigger event [STH_policy.34](https://www.stnewhorizons.org/ai/events/STH_policy.34.md) after 1 days

### Triggers events

- [Incoming Communications](https://www.stnewhorizons.org/ai/events/STH_policy.34.md) (`STH_policy.34`)

## Option 5 of 6: Revise List.

Button text key: `STH_policy.33.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.33](https://www.stnewhorizons.org/ai/events/STH_policy.33.md)

### Triggers events

- [Rivals](https://www.stnewhorizons.org/ai/events/STH_policy.33.md) (`STH_policy.33`)

## Option 6 of 6: Back.

Button text key: `STH_policy.33.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.20](https://www.stnewhorizons.org/ai/events/STH_policy.20.md)

### Triggers events

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`)

## Triggered By (2)

Events that fire this event:

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - via option 3 "End a Rivalry."
- [Rivals](https://www.stnewhorizons.org/ai/events/STH_policy.33.md) (`STH_policy.33`) - via option 5 "Revise List."

## Triggers (3)

Events this event fires:

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`) - from option 6
- [Rivals](https://www.stnewhorizons.org/ai/events/STH_policy.33.md) (`STH_policy.33`) - from option 5
- [Incoming Communications](https://www.stnewhorizons.org/ai/events/STH_policy.34.md) (`STH_policy.34`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [Rivals](https://www.stnewhorizons.org/ai/events/STH_policy.33.md) (`STH_policy.33`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
