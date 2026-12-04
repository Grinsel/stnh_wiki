# STH_undine_crisis.102

- **Type:** Event
- **ID:** `STH_undine_crisis.102`
- **Listed in:** [Events > STH_undine_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-undine-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.102](https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_crisis` (faction: species_8472, category: crisis, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_undine_crisis.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Give Technology:**
  - Tech: Home among the Solid
- Add Research Option: Undine Planet Killer
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - Remember this as target *"the_borg_undine_target"*
- **Declare War:**
  - **Target:** event_target:the_borg_undine_target
  - Attacker War Goal: Wg Undine Purge

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`) - via option 3 "End transmission."

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`)
- depth 2: [`STH_undine_crisis.102`](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.102.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
