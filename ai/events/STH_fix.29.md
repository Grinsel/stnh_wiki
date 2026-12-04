# STH_fix.29

- **Type:** Event
- **ID:** `STH_fix.29`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.29](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.29)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"undine_vanguard"* is set
  - Remove country flag *"undine_cant_jump"*

## Triggered By (2)

Events that fire this event:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`) - via its own effects (not a specific option)
- [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) (`STH_undine_story.59`) - via option 1 "War."

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`)
- depth 2: [`STH_fix.29`](https://www.stnewhorizons.org/ai/events/STH_fix.29.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
