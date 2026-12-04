# STH_mia_event.1

- **Type:** Event
- **ID:** `STH_mia_event.1`
- **Listed in:** [Events > STH_mia_event](https://www.stnewhorizons.org/ai/events/groups/sth-mia-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mia_event&selectedEvent=STH_mia_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_mia_event&selectedEvent=STH_mia_event.1)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_mia_event` (faction: generic, category: misc, 6 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_missing_in_action_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"STH_mia_event.1"* is set
- **The owner:**
  - **None of these:**
    - Is AI-controlled
    - Country flag *"the_borg_collective"* is set
    - Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **33:**
    - **Modifier:**
      - `factor = 0.33`
      - **The owner:**
        - Is at war
    - Trigger event [STH_mia_event.2](https://www.stnewhorizons.org/ai/events/STH_mia_event.2.md) after 2 days
    - Set global flag *"STH_mia_event.1"*
  - **67:**
    - **Modifier:**
      - `factor = 1.33`
      - **The owner:**
        - Is at war

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_emergency_ftl`

## Triggers (1)

Events this event fires:

- [\[This.GetName\] fleet severely damaged](https://www.stnewhorizons.org/ai/events/STH_mia_event.2.md) (`STH_mia_event.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_mia_event.1`](https://www.stnewhorizons.org/ai/events/STH_mia_event.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_mia_event.1`](https://www.stnewhorizons.org/ai/events/STH_mia_event.1.md) <- **this event**
- depth 1: [\[This.GetName\] fleet severely damaged](https://www.stnewhorizons.org/ai/events/STH_mia_event.2.md) (`STH_mia_event.2`)

## Flags set by this event

`STH_mia_event.1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
