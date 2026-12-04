# STH_situation.47

- **Type:** Event
- **ID:** `STH_situation.47`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.47](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.47)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- The owner exists
- **The owner:**
  - Country flag *"united_federation_of_planets"* is set
  - Is player-controlled
- Is Multiplayer: **no**
- **FROMFROM:**
  - Star flag *"bajoran_homeworld"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 1000`
        - Global flag *"STH_canon_mode_on"* is set
      - *Log: "Dominion War Situation Queued"*
      - Set country flag *"dominion_war_situation_queued"*
      - Trigger event [STH_situation.48](https://www.stnewhorizons.org/ai/events/STH_situation.48.md) after 720 days (random delay up to 180 days)
    - **50:**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_wormhole`

## Triggers (1)

Events this event fires:

- [`STH_situation.48`](https://www.stnewhorizons.org/ai/events/STH_situation.48.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_situation.47`](https://www.stnewhorizons.org/ai/events/STH_situation.47.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_situation.47`](https://www.stnewhorizons.org/ai/events/STH_situation.47.md) <- **this event**
- depth 1: [`STH_situation.48`](https://www.stnewhorizons.org/ai/events/STH_situation.48.md)

## Flags set by this event

`dominion_war_situation_queued`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
