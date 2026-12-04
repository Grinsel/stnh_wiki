# Solid Frontiers

- **Type:** Event
- **ID:** `STH_dominion_flavour.3060`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3060](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.3060)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Solid Frontiers (text key `STH_dominion_flavour.3060.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The Dominion has not endured for ten thousand years because we have expanded recklessly across the stars. The Jem'Hadar do not understand this - they wish for us to subject all, bring them to heel. In time, they will get their desire - but as always, we must do so carefully.

To keep our borders secure, we must show restraint, and teach our citizens similar restraint. Growth and expansion must be carefully maintained, and when needed, trimmed.

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Random System Within Border:**
    - **Where:**
      - **None of the following:**
        - **Any System Planet:**
          - Is a colony
      - starbase exists
      - **Starbase:**
        - Has Starbase Size: at least starbase_outpost
    - Remember this as target *"MemberOutpostSystem1"*
  - **Random System Within Border:**
    - **Where:**
      - starbase exists
      - **None of the following:**
        - **Any System Planet:**
          - Is a colony
      - **Starbase:**
        - Has Starbase Size: at least starbase_outpost
      - **None of these:**
        - Is the same as Target "MemberOutpostSystem1"
    - Remember this as target *"MemberOutpostSystem2"*
  - **Random System Within Border:**
    - **Where:**
      - starbase exists
      - **None of the following:**
        - **Any System Planet:**
          - Is a colony
      - **Starbase:**
        - Has Starbase Size: at least starbase_outpost
      - **None of these:**
        - Is the same as Target "MemberOutpostSystem1"
        - Is the same as Target "MemberOutpostSystem2"
    - Remember this as target *"MemberOutpostSystem3"*
  - **Random System Within Border:**
    - **Where:**
      - starbase exists
      - **None of the following:**
        - **Any System Planet:**
          - Is a colony
      - **Starbase:**
        - Has Starbase Size: at least starbase_outpost
      - **None of these:**
        - Is the same as Target "MemberOutpostSystem1"
        - Is the same as Target "MemberOutpostSystem2"
        - Is the same as Target "MemberOutpostSystem3"
    - Remember this as target *"MemberOutpostSystem4"*

## Options (6)

1. Demand Deconstruction of the \[MemberOutpostSystem1.GetName\].
2. Demand Deconstruction of the \[MemberOutpostSystem2.GetName\].
3. Demand Deconstruction of the \[MemberOutpostSystem3.GetName\].
4. Demand Deconstruction of the \[MemberOutpostSystem4.GetName\].
5. Revise List.
6. Back.

## Option 1 of 6: Demand Deconstruction of the \[MemberOutpostSystem1.GetName\].

Button text key: `STH_dominion_flavour.3060.a`

**Tooltip:** *Order the disbandment of the \[From.GetName\]'s Frontier Outpost in the \[MemberOutpostSystem1.GetName\] system. This will sour our relations with the \[From.GetName\] and cause -50 Opinion with them. However, we will gain +25 Influence and Unity.* (key `STH_dominion_flavour.3060.a.tooltip`)

### Shows if

The option is only shown if:

- Target "MemberOutpostSystem1" exists

### Effects

- **Target "MemberOutpostSystem1":**
  - **Starbase:**
    - **The fleet:**
      - Delete Fleet: This
- ***Behind the scenes:***
  - Small Political Bundle: **yes**
  - **The source:**
    - Apply opinion modifier *"opinion_demanded_outpost_deconstruction"* towards The root scope

## Option 2 of 6: Demand Deconstruction of the \[MemberOutpostSystem2.GetName\].

Button text key: `STH_dominion_flavour.3060.b`

**Tooltip:** *Order the disbandment of the \[From.GetName\]'s Frontier Outpost in the \[MemberOutpostSystem2.GetName\] system. This will sour our relations with the \[From.GetName\] and cause -50 Opinion with them. However, we will gain +25 Influence and Unity.* (key `STH_dominion_flavour.3060.b.tooltip`)

### Shows if

The option is only shown if:

- Target "MemberOutpostSystem2" exists

### Effects

- **Target "MemberOutpostSystem2":**
  - **Starbase:**
    - **The fleet:**
      - Delete Fleet: This
- ***Behind the scenes:***
  - Small Political Bundle: **yes**
  - **The source:**
    - Apply opinion modifier *"opinion_demanded_outpost_deconstruction"* towards The root scope

## Option 3 of 6: Demand Deconstruction of the \[MemberOutpostSystem3.GetName\].

Button text key: `STH_dominion_flavour.3060.c`

**Tooltip:** *Order the disbandment of the \[From.GetName\]'s Frontier Outpost in the \[MemberOutpostSystem3.GetName\] system. This will sour our relations with the \[From.GetName\] and cause -50 Opinion with them. However, we will gain +25 Influence and Unity.* (key `STH_dominion_flavour.3060.c.tooltip`)

### Shows if

The option is only shown if:

- Target "MemberOutpostSystem3" exists

### Effects

- **Target "MemberOutpostSystem3":**
  - **Starbase:**
    - **The fleet:**
      - Delete Fleet: This
- ***Behind the scenes:***
  - Small Political Bundle: **yes**
  - **The source:**
    - Apply opinion modifier *"opinion_demanded_outpost_deconstruction"* towards The root scope

## Option 4 of 6: Demand Deconstruction of the \[MemberOutpostSystem4.GetName\].

Button text key: `STH_dominion_flavour.3060.d`

**Tooltip:** *Order the disbandment of the \[From.GetName\]'s Frontier Outpost in the \[MemberOutpostSystem4.GetName\] system. This will sour our relations with the \[From.GetName\] and cause -50 Opinion with them. However, we will gain +25 Influence and Unity.* (key `STH_dominion_flavour.3060.d.tooltip`)

### Shows if

The option is only shown if:

- Target "MemberOutpostSystem4" exists

### Effects

- **Target "MemberOutpostSystem4":**
  - **Starbase:**
    - **The fleet:**
      - Delete Fleet: This
- ***Behind the scenes:***
  - Small Political Bundle: **yes**
  - **The source:**
    - Apply opinion modifier *"opinion_demanded_outpost_deconstruction"* towards The root scope

## Option 5 of 6: Revise List.

Button text key: `STH_dominion_flavour.3060.y`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3060](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3060.md)

### Triggers events

- [Solid Frontiers](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3060.md) (`STH_dominion_flavour.3060`)

## Option 6 of 6: Back.

Button text key: `STH_dominion_flavour.3060.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_flavour.3001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md)

### Triggers events

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`)

## Triggered By (2)

Events that fire this event:

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - via option 4 "Demand Deconstruction of Outpost Stations."
- [Solid Frontiers](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3060.md) (`STH_dominion_flavour.3060`) - via option 5 "Revise List."

## Triggers (2)

Events this event fires:

- [Solid Administration](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3001.md) (`STH_dominion_flavour.3001`) - from option 6
- [Solid Frontiers](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3060.md) (`STH_dominion_flavour.3060`) - from option 5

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
- depth 14: [Solid Frontiers](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.3060.md) (`STH_dominion_flavour.3060`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
