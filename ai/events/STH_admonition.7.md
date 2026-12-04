# STH_admonition.7

- **Type:** Event
- **ID:** `STH_admonition.7`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.7](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_admonition_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- **Not:** Country flag *"romulan_zhat_vash_active"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_admonition.8](https://www.stnewhorizons.org/ai/events/STH_admonition.8.md) after 2 days

## Triggered By (3)

Events that fire this event:

- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`) - via option 1 "Join the Zhat Vash."
- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.5.md) (`STH_admonition.5`) - via option 1 "Good News."
- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.6.md) (`STH_admonition.6`) - via option 1 "Good News."

## Triggers (1)

Events this event fires:

- [The Zhat Vash](https://www.stnewhorizons.org/ai/events/STH_admonition.8.md) (`STH_admonition.8`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [`STH_admonition.7`](https://www.stnewhorizons.org/ai/events/STH_admonition.7.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
