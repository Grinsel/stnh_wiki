# STH_policy.115

- **Type:** Event
- **ID:** `STH_policy.115`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.115](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.115)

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
  - Has Federation: **yes**
- **Then do:**
  - **The federation:**
    - **Random Member:**
      - **Where:**
        - Is federation leader
        - **Not:** Is the same as The root scope
      - Remember this as target *"coalitionOutreachDefendingLeader"*
- **If the following is true:**
  - Target "coalitionOutreachDefendingLeader" exists
  - **Target "coalitionOutreachDefendingLeader":**
    - Is player-controlled
    - **Not:** Is the same as The source
- **Then do:**
  - **Target "coalitionOutreachDefendingLeader":**
    - Trigger event [STH_policy.116](https://www.stnewhorizons.org/ai/events/STH_policy.116.md) after 1 days
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - Trigger event [STH_policy.111](https://www.stnewhorizons.org/ai/events/STH_policy.111.md) after 7 days
  - **Otherwise:**
    - Trigger event [STH_policy.111](https://www.stnewhorizons.org/ai/events/STH_policy.111.md) after 2 days
- **Otherwise:**
  - Trigger event [STH_policy.111](https://www.stnewhorizons.org/ai/events/STH_policy.111.md) after 2 days

## Triggered By (2)

Events that fire this event:

- [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`) - via option 1 "\[coalitionOutreachCandidate1.GetName\].", option 2 "\[coalitionOutreachCandidate2.GetName\].", option 3 "\[coalitionOutreachCandidate3.GetName\].", option 4 "\[coalitionOutreachCandidate4.GetName\].", option 5 "\[coalitionOutreachCandidate5.GetName\]."
- [`STH_policy.117`](https://www.stnewhorizons.org/ai/events/STH_policy.117.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [A Quiet Political Offer](https://www.stnewhorizons.org/ai/events/STH_policy.111.md) (`STH_policy.111`) - from the event's own effects (not a specific option)
- [A Member Is Being Courted](https://www.stnewhorizons.org/ai/events/STH_policy.116.md) (`STH_policy.116`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`)
- depth 10: [`STH_policy.115`](https://www.stnewhorizons.org/ai/events/STH_policy.115.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
