# observation.100

- **Type:** Event
- **ID:** `observation.100`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.100](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.100)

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
  - **Not:** Country flag *"observation_100_fired"* is set
  - Is Regular Pre Ftl: **yes**
  - Is Pre Industrial: **yes**
  - **The capital planet:**
    - Has Observation Outpost: **yes**
    - **Observation Outpost:**
      - Has Mission: Passive Observation
    - **Observation Outpost Owner:**
      - Is player-controlled
      - Is not a Gestalt Consciousness
      - **Not:** Country flag *"missing_scientist_chain"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"observation_100_fired"*
  - Remember this as target *"pre_ftl_country"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
    - **The planet:**
      - Set Carrier Flag: Missing Scientist Planet
    - **Observation Outpost Owner:**
      - Trigger event [observation.101](https://www.stnewhorizons.org/ai/events/observation.101.md)
- Set Situation Flag: Has Ongoing Observation Event Chain

## Triggers (1)

Events this event fires:

- [Missing Scientist](https://www.stnewhorizons.org/ai/events/observation.101.md) (`observation.101`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`observation.100`](https://www.stnewhorizons.org/ai/events/observation.100.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.100`](https://www.stnewhorizons.org/ai/events/observation.100.md) <- **this event**
- depth 1: [Missing Scientist](https://www.stnewhorizons.org/ai/events/observation.101.md) (`observation.101`)
- depth 2: [Scientist Found Dead](https://www.stnewhorizons.org/ai/events/observation.102.md) (`observation.102`)
- depth 2: [Strange Reports from \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.103.md) (`observation.103`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.104.md) (`observation.104`)
- depth 4: [Rogue Scientist Consolidates Power](https://www.stnewhorizons.org/ai/events/observation.105.md) (`observation.105`)

## Flags set by this event

`observation_100_fired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
