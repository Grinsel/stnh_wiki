# observation.1500

- **Type:** Event
- **ID:** `observation.1500`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1500](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1500)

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
  - **Not:** Country flag *"observation_1500_fired"* is set
  - **The capital planet:**
    - Has Observation Outpost: **yes**
    - **Observation Outpost:**
      - Has Mission: Specimen Collection
    - **Observation Outpost Owner:**
      - Is a regular empire
      - **All of:**
        - **Not:** Country flag *"research_proposal_country"* is set
        - Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"observation_1500_fired"*
  - Remember this as target *"pre_ftl_country"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
    - **Observation Outpost Owner:**
      - Set country flag *"research_proposal_country"*
      - Trigger event [observation.1501](https://www.stnewhorizons.org/ai/events/observation.1501.md) (random delay up to 25 days)
- Set Situation Flag: Has Ongoing Observation Event Chain

## Triggers (1)

Events this event fires:

- [Research Proposal](https://www.stnewhorizons.org/ai/events/observation.1501.md) (`observation.1501`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`observation.1500`](https://www.stnewhorizons.org/ai/events/observation.1500.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1500`](https://www.stnewhorizons.org/ai/events/observation.1500.md) <- **this event**
- depth 1: [Research Proposal](https://www.stnewhorizons.org/ai/events/observation.1501.md) (`observation.1501`)

## Flags set by this event

`observation_1500_fired`, `research_proposal_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
