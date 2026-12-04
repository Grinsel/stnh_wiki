# STH_caretaker.213

- **Type:** Event
- **ID:** `STH_caretaker.213`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.213](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.213)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_caretaker_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"VOY_Endgame_Undine_Fight"* is set
- **Not:** Country flag *"VOY_Endgame_Undine_Fight_End"* is set
- **FromFromFrom:**
  - Fleet flag *"create_undine_endgame_fleet_1"* is set OR Fleet flag *"create_undine_endgame_fleet_2"* is set OR Fleet flag *"create_undine_endgame_fleet_3"* is set
- **FROM:**
  - Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **FromFromFrom:**
    - Fleet flag *"create_undine_endgame_fleet_1"* is set
- **Then do:**
  - Set country flag *"create_undine_endgame_fleet_1_defeated"*
- **If the following is true:**
  - **FromFromFrom:**
    - Fleet flag *"create_undine_endgame_fleet_2"* is set
- **Then do:**
  - Set country flag *"create_undine_endgame_fleet_2_defeated"*
- **If the following is true:**
  - **FromFromFrom:**
    - Fleet flag *"create_undine_endgame_fleet_3"* is set
- **Then do:**
  - Set country flag *"create_undine_endgame_fleet_3_defeated"*
- **If the following is true:**
  - Country flag *"create_undine_endgame_fleet_1_defeated"* is set
  - Country flag *"create_undine_endgame_fleet_2_defeated"* is set
  - Country flag *"create_undine_endgame_fleet_3_defeated"* is set
- **Then do:**
  - Set country flag *"VOY_Endgame_Undine_Fight_End"*
  - Trigger event [STH_caretaker.214](https://www.stnewhorizons.org/ai/events/STH_caretaker.214.md) after 7 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.214.md) (`STH_caretaker.214`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 17.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`)
- depth 11: [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)
- depth 12: [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`)
- depth 13: [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md)
- depth 14: [Cold Fires - Time to Go Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.112.md) (`STH_caretaker.112`)
- depth 15: [The Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.1005.md) (`STH_caretaker.1005`)
- depth 16: [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.214.md) (`STH_caretaker.214`)
- depth 17: [`STH_caretaker.213`](https://www.stnewhorizons.org/ai/events/STH_caretaker.213.md) <- **this event**

## Flags set by this event

`create_undine_endgame_fleet_1_defeated`, `create_undine_endgame_fleet_2_defeated`, `create_undine_endgame_fleet_3_defeated`, `VOY_Endgame_Undine_Fight_End`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
