# STH_expedition.0

- **Type:** Event
- **ID:** `STH_expedition.0`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.0](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.0)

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

- Is Multiplayer: **no**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 50
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 10
- Is player-controlled
- Is at peace
- Is a normal country
- Is not a Machine Empire
- Is Infester: **no**
- **None of these:**
  - Country flag *"the_borg_collective"* is set
- Is Undine Empire: **no**
- **None of these:**
  - Country flag *"sth_expedition_reject"* is set
  - Country flag *"sth_expedition_delay"* is set
  - Country flag *"sth_expedition_recalled"* is set
- **Not all of these:**
  - **Any Situation:**
    - Is Situation Type: Expedition: To Boldly Go
  - **Any Situation:**
    - Is Situation Type: Expedition: To Boldly Go
  - **Any Situation:**
    - Is Situation Type: Expedition: To Boldly Go

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_expedition.1](https://www.stnewhorizons.org/ai/events/STH_expedition.1.md) after 20 days (random delay up to 360 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [A new 3 year mission awaits](https://www.stnewhorizons.org/ai/events/STH_expedition.1.md) (`STH_expedition.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_expedition.0`](https://www.stnewhorizons.org/ai/events/STH_expedition.0.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition.0`](https://www.stnewhorizons.org/ai/events/STH_expedition.0.md) <- **this event**
- depth 1: [A new 3 year mission awaits](https://www.stnewhorizons.org/ai/events/STH_expedition.1.md) (`STH_expedition.1`)
- depth 2: [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.2.md) (`STH_expedition.2`)
- depth 3: [Recall Expeditions](https://www.stnewhorizons.org/ai/events/STH_expedition.5001.md) (`STH_expedition.5001`)
- depth 3: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2000.md) (`STH_expedition_4.2000`)
- depth 4: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.1001.md) (`STH_expedition.1001`)
- depth 4: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.4.md) (`STH_expedition.4`)
- depth 4: [`STH_expedition.5000`](https://www.stnewhorizons.org/ai/events/STH_expedition.5000.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
