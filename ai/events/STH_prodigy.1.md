# STH_prodigy.1

- **Type:** Event
- **ID:** `STH_prodigy.1`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.1](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_prodigy_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: at least 219
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: at least 82
- **The owner:**
  - Country flag *"protostar_comissioned"* is set
  - Is player-controlled
- **For any country where:**
  - Country flag *"vau_nakat_order"* is set
- Ship flag *"legend_protostar"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **70:**
    - **Modifier:**
      - `factor = 10000`
      - Global flag *"STH_canon_mode_on"* is set
    - Trigger event [STH_prodigy.4](https://www.stnewhorizons.org/ai/events/STH_prodigy.4.md)
  - **25:**
    - Trigger event [STH_prodigy.2](https://www.stnewhorizons.org/ai/events/STH_prodigy.2.md)
  - **5:**
    - Trigger event [STH_prodigy.3](https://www.stnewhorizons.org/ai/events/STH_prodigy.3.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_jump_drive`

## Triggers (3)

Events this event fires:

- [USS Protostar Survives Proto-Warp jump](https://www.stnewhorizons.org/ai/events/STH_prodigy.2.md) (`STH_prodigy.2`) - from the event's own effects (not a specific option)
- [USS Protostar Destroyed](https://www.stnewhorizons.org/ai/events/STH_prodigy.3.md) (`STH_prodigy.3`) - from the event's own effects (not a specific option)
- [USS Protostar vanishes in Protowarp Flight](https://www.stnewhorizons.org/ai/events/STH_prodigy.4.md) (`STH_prodigy.4`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`)
- depth 4: [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`)
- depth 5: [Protostar crashes on Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.5.md) (`STH_prodigy.5`)
- depth 6: [USS Protostar vanishes in Protowarp Flight](https://www.stnewhorizons.org/ai/events/STH_prodigy.4.md) (`STH_prodigy.4`)
- depth 7: [`STH_prodigy.1`](https://www.stnewhorizons.org/ai/events/STH_prodigy.1.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
