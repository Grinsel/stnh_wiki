# STH_policy.49

- **Type:** Event
- **ID:** `STH_policy.49`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.49](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.49)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_policy_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of the following:**
    - **The source:**
      - **Any War Participant:**
        - Is the same as The root scope
- **Then do:**
  - **Add Casus Belli:**
    - Type: Cb Ally Defence
    - Who: From.Attacker
    - `days = 360`
  - Trigger event [STH_policy.55](https://www.stnewhorizons.org/ai/events/STH_policy.55.md)

## Triggered By (1)

Events that fire this event:

- [No Ceasefire](https://www.stnewhorizons.org/ai/events/STH_policy.43.md) (`STH_policy.43`) - via option 1 "We join the war on the side of the defenders."

## Triggers (1)

Events this event fires:

- [Direct Intervention Blocked](https://www.stnewhorizons.org/ai/events/STH_policy.55.md) (`STH_policy.55`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [Peacekeeping](https://www.stnewhorizons.org/ai/events/STH_policy.40.md) (`STH_policy.40`)
- depth 11: [End the War!](https://www.stnewhorizons.org/ai/events/STH_policy.41.md) (`STH_policy.41`)
- depth 12: [No Ceasefire](https://www.stnewhorizons.org/ai/events/STH_policy.43.md) (`STH_policy.43`)
- depth 13: [`STH_policy.49`](https://www.stnewhorizons.org/ai/events/STH_policy.49.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
