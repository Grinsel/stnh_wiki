# observation.200

- **Type:** Event
- **ID:** `observation.200`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.200](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.200)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `observation_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - **Not:** Country flag *"observation_200_fired"* is set
  - Has Blocked Random Devastating Pre Ftl Events: **no**
  - Pre Ftl Modern Era: **yes**
  - **The capital planet:**
    - Has Observation Outpost: **yes**
    - **Observation Outpost:**
      - Has Mission: Passive Observation
    - **Observation Outpost Owner:**
      - Is player-controlled
      - **Not:** Country flag *"shuttle_intercepted"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"observation_200_fired"*
  - Remember this as target *"pre_ftl_country"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
    - **Observation Outpost Owner:**
      - Trigger event [observation.201](https://www.stnewhorizons.org/ai/events/observation.201.md)
      - Set country flag *"shuttle_intercepted"*
- Set Situation Flag: Has Ongoing Observation Event Chain

## Triggers (1)

Events this event fires:

- [Shuttle Crash on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.201.md) (`observation.201`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`observation.200`](https://www.stnewhorizons.org/ai/events/observation.200.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.200`](https://www.stnewhorizons.org/ai/events/observation.200.md) <- **this event**
- depth 1: [Shuttle Crash on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.201.md) (`observation.201`)

## Flags set by this event

`observation_200_fired`, `shuttle_intercepted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
