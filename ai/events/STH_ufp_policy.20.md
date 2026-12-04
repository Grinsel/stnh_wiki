# STH_ufp_policy.20

- **Type:** Event
- **ID:** `STH_ufp_policy.20`
- **Listed in:** [Events > STH_ufp_policy](https://www.stnewhorizons.org/ai/events/groups/sth-ufp-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ufp_policy&selectedEvent=STH_ufp_policy.20](https://www.stnewhorizons.org/events.html?namespace=STH_ufp_policy&selectedEvent=STH_ufp_policy.20)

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

- Remove Dominion Members Modifiers: **yes**
- Add Dominion Members Modifiers: **yes**
- Add Dominion Members Bonus: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_ufp_policy.2`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.2.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_fix.270`](https://www.stnewhorizons.org/ai/events/STH_fix.270.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.270`](https://www.stnewhorizons.org/ai/events/STH_fix.270.md)
- depth 1: [`STH_fix.265`](https://www.stnewhorizons.org/ai/events/STH_fix.265.md)
- depth 1: [`STH_fix.274`](https://www.stnewhorizons.org/ai/events/STH_fix.274.md)
- depth 2: [`STH_ufp_policy.2`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.2.md)
- depth 3: [`STH_ufp_policy.20`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.20.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
