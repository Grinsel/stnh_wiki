# STH_ufp_policy.21

- **Type:** Event
- **ID:** `STH_ufp_policy.21`
- **Listed in:** [Events > STH_ufp_policy](https://www.stnewhorizons.org/ai/events/groups/sth-ufp-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ufp_policy&selectedEvent=STH_ufp_policy.21](https://www.stnewhorizons.org/events.html?namespace=STH_ufp_policy&selectedEvent=STH_ufp_policy.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ufp_policy` (faction: generic, category: misc, 5 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_ufp_policy_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Active Tradition: Knowledge is Life
- Country flag *"the_dominion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Add Dominion Members Bonus: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
