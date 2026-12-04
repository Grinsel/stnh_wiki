# Inbound Communications

- **Type:** Event
- **ID:** `STH_policy.26`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.26](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Inbound Communications (text key `STH_policy.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_politics1` ([image](https://www.stnewhorizons.org/pictures/politics1.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

We have received a communique from \[Prev.GetName\] they wish to invite us to a diplomatic conference in a bid to repair the deteriorating relationship between our two empires.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"poorRelation"*

## Options (2)

1. Accept.
2. Reject.

## Option 1 of 2: Accept.

Button text key: `STH_policy.26.a`

### Effects

- Medium Fixed Influence Cost: **yes**
- Set country flag *"poorRelationEvent"*
- ***Behind the scenes:***
  - **The root scope:**
    - Trigger event [STH_policy.27](https://www.stnewhorizons.org/ai/events/STH_policy.27.md) after 5 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **+20 priority**
- **+40 priority**

### Triggers events

- [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.27.md) (`STH_policy.27`)

### Flags set

`poorRelationEvent`

## Option 2 of 2: Reject.

Button text key: `STH_policy.26.b`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Trigger event [STH_policy.28](https://www.stnewhorizons.org/ai/events/STH_policy.28.md) after 5 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **+20 priority**
- **+40 priority**

### Triggers events

- [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.28.md) (`STH_policy.28`)

## Triggered By (1)

Events that fire this event:

- [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.25.md) (`STH_policy.25`) - via option 1 "\[poorRelation1.GetName\].", option 2 "\[poorRelation2.GetName\].", option 3 "\[poorRelation3.GetName\].", option 4 "\[poorRelation4.GetName\]."

## Triggers (2)

Events this event fires:

- [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.27.md) (`STH_policy.27`) - from option 1
- [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.28.md) (`STH_policy.28`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 10: [Improve Relations](https://www.stnewhorizons.org/ai/events/STH_policy.25.md) (`STH_policy.25`)
- depth 11: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_policy.26.md) (`STH_policy.26`) <- **this event**

## Flags set by this event

`poorRelationEvent`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
