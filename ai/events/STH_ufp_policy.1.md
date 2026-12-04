# STH_ufp_policy.1

- **Type:** Event
- **ID:** `STH_ufp_policy.1`
- **Listed in:** [Events > STH_ufp_policy](https://www.stnewhorizons.org/ai/events/groups/sth-ufp-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ufp_policy&selectedEvent=STH_ufp_policy.1](https://www.stnewhorizons.org/events.html?namespace=STH_ufp_policy&selectedEvent=STH_ufp_policy.1)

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

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"federation_members"* = 0

## After Effects

Executed after the player has picked an option (whichever it is):

- **Every Subject:**
  - **Where:**
    - Country type is **Ufp Member World**
  - **The root scope:**
    - Set variable *"federation_members"* = 1
- Trigger event [STH_ufp_policy.10](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.10.md)

## Triggers (1)

Events this event fires:

- [`STH_ufp_policy.10`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.10.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_ufp_policy.1`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_ufp_policy.1`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.1.md) <- **this event**
- depth 1: [`STH_ufp_policy.10`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.10.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
