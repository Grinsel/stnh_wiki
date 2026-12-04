# observation.0

- **Type:** Event
- **ID:** `observation.0`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.0](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.0)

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

- **Not:** Global flag *"asteroid_sighted_pre_ftl_global"* is set
- **The owner:**
  - Is not an Assimilator
  - **Not:** Country flag *"observation_0_fired"* is set
  - Has Blocked Random Devastating Pre Ftl Events: **no**
  - **The capital planet:**
    - **Any one of:**
      - **Not:** Global flag *"asteroid_sighted_pre_ftl_global"* is set
      - Has Observation Outpost: **yes**
    - **Not:** Has deposit **Impact Crater**
    - Is Artificial: **no**
    - Has Anomaly: **no**
    - **If the following is true:**
      - Has Observation Outpost: **yes**
    - **Then do:**
      - **Observation Outpost:**
        - Has Mission: Passive Observation

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Has Ongoing Observation Event Chain
- **The owner:**
  - Set country flag *"observation_0_fired"*
  - Remember this as target *"pre_ftl_country"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
    - **The planet:**
      - Set Carrier Flag: Asteroid Sighted Planet
    - **If the following is true:**
      - observation_outpost_owner exists
    - **Then do:**
      - **Observation Outpost Owner:**
        - Set country flag *"asteroid_sighted_pre_ftl_country"*
        - Trigger event [observation.2](https://www.stnewhorizons.org/ai/events/observation.2.md)
    - **Otherwise:**
      - **The owner:**
        - Trigger event [observation.1](https://www.stnewhorizons.org/ai/events/observation.1.md)
      - Set global flag *"asteroid_sighted_pre_ftl_global"* (50 years)

## Triggers (2)

Events this event fires:

- [`observation.1`](https://www.stnewhorizons.org/ai/events/observation.1.md) - from the event's own effects (not a specific option)
- [Asteroid Approaching \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2.md) (`observation.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`observation.0`](https://www.stnewhorizons.org/ai/events/observation.0.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.0`](https://www.stnewhorizons.org/ai/events/observation.0.md) <- **this event**
- depth 1: [`observation.1`](https://www.stnewhorizons.org/ai/events/observation.1.md)
- depth 1: [Asteroid Approaching \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2.md) (`observation.2`)
- depth 2: [Asteroid Diverted](https://www.stnewhorizons.org/ai/events/observation.10.md) (`observation.10`)
- depth 2: [`observation.3`](https://www.stnewhorizons.org/ai/events/observation.3.md)
- depth 2: [Observation Post Destroyed](https://www.stnewhorizons.org/ai/events/observation.5.md) (`observation.5`)
- depth 3: [Asteroid Impacts \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.4.md) (`observation.4`)

## Flags set by this event

`asteroid_sighted_pre_ftl_country`, `asteroid_sighted_pre_ftl_global`, `observation_0_fired`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
