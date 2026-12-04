# The Great Link

- **Type:** Event
- **ID:** `STH_dominion_flavour.1024`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1024](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1024)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** The Great Link (text key `STH_dominion_flavour.1024.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have successfully infiltrated the \[From.GetName\]'s planetary armed forces and replaced \[replacedLeader.GetName\] with a Changeling.

**Condition** (this text is used if):

- Target "replacedLeader" exists

## Description variant 2 of 2

We have been unsuccessful in our infiltration of the \[From.GetName\]'s planetary armed forces.

**Condition** (this text is used if):

- **Not:** Target "replacedLeader" exists

## Trigger Conditions

The event can only fire if:

- Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Military Leader: **yes**
      - **Not:** Leader flag *"changeling_infiltrator"* is set
    - Remember this as target *"replacedLeader"*
- **If the following is true:**
  - Target "replacedLeader" exists
- **Then do:**
  - **Target "replacedLeader":**
    - **The species:**
      - Remember this as target *"replacedSpecies"*
    - Change Species: Event Target:FounderSpecies
    - Change Leader Portrait: Event Target:ReplacedSpecies
    - Set leader flag *"changeling_infiltrator_for:@Root"*
    - Set leader flag *"changeling_infiltrator"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_dominion_flavour.1024.a`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_flavour.1018`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1018.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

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
- depth 13: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1011.md) (`STH_dominion_flavour.1011`)
- depth 14: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1013.md) (`STH_dominion_flavour.1013`)
- depth 15: [`STH_dominion_flavour.1018`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1018.md)
- depth 16: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1024.md) (`STH_dominion_flavour.1024`) <- **this event**

## Flags set by this event

`changeling_infiltrator`, `changeling_infiltrator_for:@Root`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
