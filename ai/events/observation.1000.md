# observation.1000

- **Type:** Event
- **ID:** `observation.1000`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1000](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1000)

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
  - **Not:** Country flag *"observation_1000_fired"* is set
  - Is Regular Pre Ftl: **yes**
  - Has Pre Ftl Age: Industrial Age OR Pre Ftl Modern Era:
  - **The capital planet:**
    - Has Observation Outpost: **yes**
    - **Observation Outpost:**
      - Has Mission: Specimen Collection
    - **Observation Outpost Owner:**
      - Is player-controlled
      - **Not:** Has **Gestalt Consciousness** ethic
      - **None of the following:**
        - **Has Relation Flag:**
          - Who: Root.Owner
          - Flag: Scientist Abduction

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"observation_1000_fired"*
  - Remember this as target *"pre_ftl_country"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
    - **Observation Outpost Owner:**
      - Trigger event [observation.1001](https://www.stnewhorizons.org/ai/events/observation.1001.md)
      - **Set Relation Flag:**
        - Who: Event Target:Pre Ftl Country
        - Flag: Scientist Abduction
- Set Situation Flag: Has Ongoing Observation Event Chain

## Triggers (1)

Events this event fires:

- [Abduction Proposal](https://www.stnewhorizons.org/ai/events/observation.1001.md) (`observation.1001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`observation.1000`](https://www.stnewhorizons.org/ai/events/observation.1000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1000`](https://www.stnewhorizons.org/ai/events/observation.1000.md) <- **this event**
- depth 1: [Abduction Proposal](https://www.stnewhorizons.org/ai/events/observation.1001.md) (`observation.1001`)
- depth 2: [Breakthrough on \[pre_ftl_planet.GetName\]!](https://www.stnewhorizons.org/ai/events/observation.1004.md) (`observation.1004`)

## Flags set by this event

`observation_1000_fired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
