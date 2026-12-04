# STH_ufp_policy.2

- **Type:** Event
- **ID:** `STH_ufp_policy.2`
- **Listed in:** [Events > STH_ufp_policy](https://www.stnewhorizons.org/ai/events/groups/sth-ufp-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ufp_policy&selectedEvent=STH_ufp_policy.2](https://www.stnewhorizons.org/events.html?namespace=STH_ufp_policy&selectedEvent=STH_ufp_policy.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ufp_policy` (faction: generic, category: misc, 5 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_ufp_policy_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"dominion_members"* = 0

## After Effects

Executed after the player has picked an option (whichever it is):

- **Every Subject:**
  - **Where:**
    - Is Member World: **yes**
  - **The root scope:**
    - Set variable *"dominion_members"* = 1
- Trigger event [STH_ufp_policy.20](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.20.md)

## Triggered By (1)

Events that fire this event:

- [`STH_fix.265`](https://www.stnewhorizons.org/ai/events/STH_fix.265.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_ufp_policy.20`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.20.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_fix.270`](https://www.stnewhorizons.org/ai/events/STH_fix.270.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.270`](https://www.stnewhorizons.org/ai/events/STH_fix.270.md)
- depth 1: [`STH_fix.265`](https://www.stnewhorizons.org/ai/events/STH_fix.265.md)
- depth 1: [`STH_fix.274`](https://www.stnewhorizons.org/ai/events/STH_fix.274.md)
- depth 2: [`STH_ufp_policy.2`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.2.md) <- **this event**
- depth 3: [`STH_ufp_policy.20`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.20.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
