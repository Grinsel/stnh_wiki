# observation.3

- **Type:** Event
- **ID:** `observation.3`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.3](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `observation_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Target "pre ftl planet.owner":**
    - Is a primitive civilization
- **Then do:**
  - Trigger event [observation.4](https://www.stnewhorizons.org/ai/events/observation.4.md)
- **Otherwise:**
  - Remove country flag *"asteroid_sighted_pre_ftl_country"*
  - **Target "pre ftl planet":**
    - Remove planet flag *"asteroid_sighted_planet"*
    - **Carrier Event:**
      - Id: Colony.183

## Triggered By (1)

Events that fire this event:

- [Asteroid Approaching \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2.md) (`observation.2`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Asteroid Impacts \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.4.md) (`observation.4`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`observation.0`](https://www.stnewhorizons.org/ai/events/observation.0.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.0`](https://www.stnewhorizons.org/ai/events/observation.0.md)
- depth 1: [`observation.1`](https://www.stnewhorizons.org/ai/events/observation.1.md)
- depth 1: [Asteroid Approaching \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2.md) (`observation.2`)
- depth 2: [Asteroid Diverted](https://www.stnewhorizons.org/ai/events/observation.10.md) (`observation.10`)
- depth 2: [`observation.3`](https://www.stnewhorizons.org/ai/events/observation.3.md) <- **this event**
- depth 2: [Observation Post Destroyed](https://www.stnewhorizons.org/ai/events/observation.5.md) (`observation.5`)
- depth 3: [Asteroid Impacts \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.4.md) (`observation.4`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
