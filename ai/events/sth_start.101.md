# sth_start.101

- **Type:** Event
- **ID:** `sth_start.101`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.101](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_start.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Sth Ufp Valid Maps: **yes**
- **None of these:**
  - Has Ai Personality: Federation Founders
  - Country flag *"united_earth"* is set
  - Country flag *"vulcan_high_command"* is set
  - Country flag *"tellarian_technocracy"* is set
  - Country flag *"andorian_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [sth_start.102](https://www.stnewhorizons.org/ai/events/sth_start.102.md) after 4 days

## Triggers (1)

Events this event fires:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/sth_start.102.md) (`sth_start.102`) - from the event's own effects (not a specific option)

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
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/sth_start.102.md) (`sth_start.102`)
- depth 11: [`sth_start.101`](https://www.stnewhorizons.org/ai/events/sth_start.101.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
