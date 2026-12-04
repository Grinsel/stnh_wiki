# STH_expedition.399

- **Type:** Event
- **ID:** `STH_expedition.399`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.399](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.399)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 50
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 10
- Is player-controlled
- **For any owned ship where:**
  - Ship flag *"flag_ship"* is set OR Ship flag *"hero_ship"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_expedition.400](https://www.stnewhorizons.org/ai/events/STH_expedition.400.md) (random delay up to 360 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (1)

Events this event fires:

- [A new 3 year mission awaits our Flagship](https://www.stnewhorizons.org/ai/events/STH_expedition.400.md) (`STH_expedition.400`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_expedition.399`](https://www.stnewhorizons.org/ai/events/STH_expedition.399.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition.399`](https://www.stnewhorizons.org/ai/events/STH_expedition.399.md) <- **this event**
- depth 1: [A new 3 year mission awaits our Flagship](https://www.stnewhorizons.org/ai/events/STH_expedition.400.md) (`STH_expedition.400`)
- depth 2: [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.401.md) (`STH_expedition.401`)
- depth 3: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.403.md) (`STH_expedition.403`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
