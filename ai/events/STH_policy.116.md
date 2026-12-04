# A Member Is Being Courted

- **Type:** Event
- **ID:** `STH_policy.116`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.116](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.116)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** A Member Is Being Courted (text key `STH_policy.116.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our Coalition partner \[From.GetName\] is being quietly approached by \[FromFrom.GetName\], who wishes to pull them into an existing rival bloc. We can stay out of it, or we can try to convince them that their future is still better with us.

**Condition** (this text is used if):

- **The source's source:**
  - Has Federation: **yes**

## Description variant 2 of 2

Our Coalition partner \[From.GetName\] is being quietly approached by \[FromFrom.GetName\], who wishes to pull them away from us and align with them as the seed of a new bloc. We can stay out of it, or we can try to convince them that their future is still better with us.

**Condition** (this text is used if):

- **The source's source:**
  - **Not:** Has Federation:

## Options (3)

1. Let Them Decide for Themselves.
2. Offer Material Support.
3. Promise Greater Standing in the Coalition.

## Option 1 of 3: Let Them Decide for Themselves.

Button text key: `STH_policy.116.a`

## Option 2 of 3: Offer Material Support.

Button text key: `STH_policy.116.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 1000
- Has Minerals: Amount: at least 500

### Effects

- ***Behind the scenes:***
  - Gain Energy Credits -1000, Minerals -500
  - **The source:**
    - Set country flag *"coalition_outreach_counter_aid"* (120 days)
    - Apply opinion modifier *"opinion_large_boost"* towards The root scope
    - **Add Trust:**
      - Who: Root
      - `amount = 25`
  - Apply opinion modifier *"opinion_large_boost"* towards The source
  - **Add Trust:**
    - Who: From
    - `amount = 25`

### Flags set

`coalition_outreach_counter_aid`

## Option 3 of 3: Promise Greater Standing in the Coalition.

Button text key: `STH_policy.116.c`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 50
- Has Unity: Amount: at least 250

### Effects

- ***Behind the scenes:***
  - Gain Influence -50, Unity -250
  - **The federation:**
    - +10 Add Cohesion
  - **The source:**
    - Set country flag *"coalition_outreach_counter_reforms"* (120 days)
    - Apply opinion modifier *"opinion_large_boost"* towards The root scope
    - **Add Trust:**
      - Who: Root
      - `amount = 40`
  - Apply opinion modifier *"opinion_large_boost"* towards The source
  - **Add Trust:**
    - Who: From
    - `amount = 40`

### Flags set

`coalition_outreach_counter_reforms`

## Triggered By (1)

Events that fire this event:

- [`STH_policy.115`](https://www.stnewhorizons.org/ai/events/STH_policy.115.md) - via its own effects (not a specific option)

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
- depth 9: [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`)
- depth 10: [`STH_policy.115`](https://www.stnewhorizons.org/ai/events/STH_policy.115.md)
- depth 11: [A Member Is Being Courted](https://www.stnewhorizons.org/ai/events/STH_policy.116.md) (`STH_policy.116`) <- **this event**

## Flags set by this event

`coalition_outreach_counter_aid`, `coalition_outreach_counter_reforms`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
