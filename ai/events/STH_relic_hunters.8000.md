# STH_relic_hunters.8000

- **Type:** Event
- **ID:** `STH_relic_hunters.8000`
- **Listed in:** [Events > (no namespace)](https://www.stnewhorizons.org/ai/events/groups/no-namespace.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?selectedEvent=STH_relic_hunters.8000](https://www.stnewhorizons.org/events.html?selectedEvent=STH_relic_hunters.8000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** none
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_relic_hunters_on_actions_events.txt`

## Trigger Conditions

The event can only fire if:

- Num Owned Relics: more than 0
- The source exists
- **The source:**
  - Is a normal country
  - Is independent

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"STH_relic_hunters_destroyed_country"*
- **The source:**
  - **Steal Relic:**
    - **Target:** event_target:STH_relic_hunters_destroyed_country
    - Relic: All
  - Trigger event [STH_relic_hunters.8001](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.8001.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_destroyed`

## Triggers (1)

Events this event fires:

- [We have gained their cultural relics](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.8001.md) (`STH_relic_hunters.8001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_relic_hunters.8000`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.8000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_relic_hunters.8000`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.8000.md) <- **this event**
- depth 1: [We have gained their cultural relics](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.8001.md) (`STH_relic_hunters.8001`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
