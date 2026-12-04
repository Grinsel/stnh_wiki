# STH_galactic_features.3054

- **Type:** Event
- **ID:** `STH_galactic_features.3054`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3054](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3054)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_features_events.txt`

## Trigger Conditions

The event can only fire if:

- Is at peace
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **30:**
    - Trigger event [STH_galactic_features.3050](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3050.md) after 10 days (random delay up to 60 days)
  - **70:**
    - **Modifier:**
      - `factor = 0`
      - **None of the following:**
        - **For any subject where:**
          - Country flag *"risian_hedony"* is set
    - Trigger event [STH_galactic_features.3056](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3056.md) after 10 days (random delay up to 60 days)

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_features.3053`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3053.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Shore Leave](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3050.md) (`STH_galactic_features.3050`) - from the event's own effects (not a specific option)
- [Shore Leave](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3056.md) (`STH_galactic_features.3056`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_galactic_features.3053`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3053.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.3053`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3053.md)
- depth 1: [`STH_galactic_features.3054`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3054.md) <- **this event**
- depth 2: [Shore Leave](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3050.md) (`STH_galactic_features.3050`)
- depth 2: [Shore Leave](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3056.md) (`STH_galactic_features.3056`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
