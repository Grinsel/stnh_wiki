# STH_ufp_policy.10

- **Type:** Event
- **ID:** `STH_ufp_policy.10`
- **Listed in:** [Events > STH_ufp_policy](https://www.stnewhorizons.org/ai/events/groups/sth-ufp-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ufp_policy&selectedEvent=STH_ufp_policy.10](https://www.stnewhorizons.org/events.html?namespace=STH_ufp_policy&selectedEvent=STH_ufp_policy.10)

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

- **Any one of:**
  - Has policy: *"policy_flag_ufp_war"*
  - Has policy: *"policy_flag_ufp_humanitarian"*
  - Has policy: *"policy_flag_ufp_economic"*
  - Has policy: *"policy_flag_ufp_tech"*
  - Has policy: *"policy_flag_ufp_cultural"*
  - Has policy: *"policy_flag_ufp_industrial"*
  - Has policy: *"policy_flag_ufp_crew"*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove Ufp Policy Modifiers: **yes**
- Add Ufp Policy Modifiers: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_policy_changed`

## Triggered By (1)

Events that fire this event:

- [`STH_ufp_policy.1`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_ufp_policy.1`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_ufp_policy.1`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.1.md)
- depth 1: [`STH_ufp_policy.10`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.10.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
