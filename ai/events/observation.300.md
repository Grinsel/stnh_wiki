# observation.300

- **Type:** Event
- **ID:** `observation.300`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.300](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.300)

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
  - **Not:** Country flag *"observation_300_fired"* is set
  - Is Regular Pre Ftl: **yes**
  - Is not Pacifist
  - Pre Ftl Medieval Era: OR Pre Ftl Victorian Era:
  - **The capital planet:**
    - Has Observation Outpost: **yes**
    - **Observation Outpost:**
      - Has Mission: Passive Observation
    - **Observation Outpost Owner:**
      - Is player-controlled
      - Is not a Gestalt Consciousness
      - **Not:** Country flag *"smuggler_outpost_chain"* is set
      - **For any owned planet where:**
        - Crime: at least 10

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"observation_300_fired"*
  - Remember this as target *"pre_ftl_country"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
    - **The planet:**
      - Set Carrier Flag: Smuggler Outpost Planet
    - **Observation Outpost Owner:**
      - Trigger event [observation.301](https://www.stnewhorizons.org/ai/events/observation.301.md)
      - Set country flag *"smuggler_outpost"*
- Set Situation Flag: Has Ongoing Observation Event Chain

## Triggers (1)

Events this event fires:

- [Smuggler Outpost](https://www.stnewhorizons.org/ai/events/observation.301.md) (`observation.301`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`observation.300`](https://www.stnewhorizons.org/ai/events/observation.300.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.300`](https://www.stnewhorizons.org/ai/events/observation.300.md) <- **this event**
- depth 1: [Smuggler Outpost](https://www.stnewhorizons.org/ai/events/observation.301.md) (`observation.301`)

## Flags set by this event

`observation_300_fired`, `smuggler_outpost`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
