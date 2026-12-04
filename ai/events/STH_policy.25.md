# Improve Relations

- **Type:** Event
- **ID:** `STH_policy.25`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.25](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Improve Relations (text key `STH_policy.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Our diplomatic service has identified a number of Empires that harbor a negative view of us, one that has deteriorated steadily over the last couple of years.

The recommendation is to invite them to a conference and attempt to smooth over any ill feeling between our two nations.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Neighbor Country:**
  - **Where:**
    - **Opinion Level:**
      - Who: Root
      - Level: at most poor
  - Remember this as target *"poorRelation1"*
- **Random Neighbor Country:**
  - **Where:**
    - **Not:** Is the same as Target "poorRelation1"
    - **Opinion Level:**
      - Who: Root
      - Level: at most poor
  - Remember this as target *"poorRelation2"*
- **Random Relation:**
  - **Where:**
    - **None of these:**
      - Is the same as Target "poorRelation1"
      - Is the same as Target "poorRelation2"
    - **Opinion Level:**
      - Who: Root
      - Level: at most poor
  - Remember this as target *"poorRelation3"*
- **Random Relation:**
  - **Where:**
    - **None of these:**
      - Is the same as Target "poorRelation1"
      - Is the same as Target "poorRelation2"
      - Is the same as Target "poorRelation3"
    - **Opinion Level:**
      - Who: Root
      - Level: at most poor
  - Remember this as target *"poorRelation4"*

## Options (6)

1. \[poorRelation1.GetName\].
2. \[poorRelation2.GetName\].
3. \[poorRelation3.GetName\].
4. \[poorRelation4.GetName\].
5. Revise List.
6. Back.

## Option 1 of 6: \[poorRelation1.GetName\].

Button text key: `STH_policy.25.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 125

### Shows if

The option is only shown if:

- Target "poorRelation1" exists

### Effects

- Gain Unity -125
- **Target "poorRelation1":**
  - Trigger event [STH_policy.26](https://www.stnewhorizons.org/ai/events/STH_policy.26.md) after 1 days

### Triggers events

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_policy.26.md) (`STH_policy.26`)

## Option 2 of 6: \[poorRelation2.GetName\].

Button text key: `STH_policy.25.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 125

### Shows if

The option is only shown if:

- Target "poorRelation2" exists

### Effects

- Gain Unity -125
- **Target "poorRelation2":**
  - Trigger event [STH_policy.26](https://www.stnewhorizons.org/ai/events/STH_policy.26.md) after 1 days

### Triggers events

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_policy.26.md) (`STH_policy.26`)

## Option 3 of 6: \[poorRelation3.GetName\].

Button text key: `STH_policy.25.c`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 125

### Shows if

The option is only shown if:

- Target "poorRelation3" exists

### Effects

- Gain Unity -125
- **Target "poorRelation3":**
  - Trigger event [STH_policy.26](https://www.stnewhorizons.org/ai/events/STH_policy.26.md) after 1 days

### Triggers events

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_policy.26.md) (`STH_policy.26`)

## Option 4 of 6: \[poorRelation4.GetName\].

Button text key: `STH_policy.25.d`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 125

### Shows if

The option is only shown if:

- Target "poorRelation4" exists

### Effects

- Gain Unity -125
- **Target "poorRelation4":**
  - Trigger event [STH_policy.26](https://www.stnewhorizons.org/ai/events/STH_policy.26.md) after 1 days

### Triggers events

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_policy.26.md) (`STH_policy.26`)

## Option 5 of 6: Revise List.

Button text key: `STH_policy.33.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.25](https://www.stnewhorizons.org/ai/events/STH_policy.25.md)

### Triggers events

- [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.25.md) (`STH_policy.25`)

## Option 6 of 6: Back.

Button text key: `STH_policy.33.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.20](https://www.stnewhorizons.org/ai/events/STH_policy.20.md)

### Triggers events

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`)

## Triggered By (2)

Events that fire this event:

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - via option 2 "Improve Relations."
- [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.25.md) (`STH_policy.25`) - via option 5 "Revise List."

## Triggers (3)

Events this event fires:

- [Condemn a War](https://www.stnewhorizons.org/ai/events/STH_policy.20.md) (`STH_policy.20`) - from option 6
- [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.25.md) (`STH_policy.25`) - from option 5
- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_policy.26.md) (`STH_policy.26`) - from option 1, option 2, option 3, option 4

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
- depth 10: [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.25.md) (`STH_policy.25`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
