# observation.6

- **Type:** Event
- **ID:** `observation.6`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.6](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `observation_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Asteroid Sighted Planet
  - **Not:** Has Carrier Flag: Impacted Asteroid
- The source exists
- **FROM:**
  - Country flag *"incoming_asteroid_pre_ftl"* is set
- **FromFromFrom:**
  - Fleet flag *"incoming_asteroid_pre_ftl"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Asteroid Sighted Planet
  - Remove planet flag *"asteroid_sighted_planet"*
  - Remember this as target *"pre_ftl_planet"*
  - **Observation Outpost:**
    - Set Event Locked: **no**
- **Target "pre ftl planet":**
  - **The owner:**
    - Remember this as target *"pre_ftl_country"*
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain
- **If the following is true:**
  - Country flag *"asteroid_sighted_pre_ftl_country"* is set
- **Then do:**
  - Trigger event [observation.7](https://www.stnewhorizons.org/ai/events/observation.7.md)
  - Remove country flag *"asteroid_sighted_pre_ftl_country"*
- **Otherwise:**
  - Trigger event [observation.8](https://www.stnewhorizons.org/ai/events/observation.8.md)
  - **Pick a random country:**
    - **Where:**
      - Country flag *"asteroid_sighted_pre_ftl_country"* is set
    - Trigger event [observation.9](https://www.stnewhorizons.org/ai/events/observation.9.md)
    - Remove country flag *"asteroid_sighted_pre_ftl_country"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (3)

Events this event fires:

- [Asteroid Destroyed](https://www.stnewhorizons.org/ai/events/observation.7.md) (`observation.7`) - from the event's own effects (not a specific option)
- [Asteroid Destroyed](https://www.stnewhorizons.org/ai/events/observation.8.md) (`observation.8`) - from the event's own effects (not a specific option)
- [Asteroid Destroyed](https://www.stnewhorizons.org/ai/events/observation.9.md) (`observation.9`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`observation.6`](https://www.stnewhorizons.org/ai/events/observation.6.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.6`](https://www.stnewhorizons.org/ai/events/observation.6.md) <- **this event**
- depth 1: [Asteroid Destroyed](https://www.stnewhorizons.org/ai/events/observation.7.md) (`observation.7`)
- depth 1: [Asteroid Destroyed](https://www.stnewhorizons.org/ai/events/observation.8.md) (`observation.8`)
- depth 1: [Asteroid Destroyed](https://www.stnewhorizons.org/ai/events/observation.9.md) (`observation.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
