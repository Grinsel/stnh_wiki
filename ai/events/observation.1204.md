# observation.1204

- **Type:** Event
- **ID:** `observation.1204`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1204](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1204)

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

- **Randomly choose one of:**
  - **50:**
    - **Target "pre ftl country":**
      - **Random Situation:**
        - **Where:**
          - Is Situation Type: Technological Progression
        - Remove Situation Flag: Has Ongoing Observation Event Chain
      - **The capital planet -> Observation Outpost:**
        - Set Event Locked: **no**
  - **50:**
    - **Modifier:**
      - `factor = 0`
      - **Target "pre ftl country":**
        - **Not:** Has Pre Ftl Age: Early Space Age
    - Trigger event [observation.1205](https://www.stnewhorizons.org/ai/events/observation.1205.md)
- **Target "pre ftl country":**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - Remove Situation Flag: Has Ongoing Observation Event Chain

## Triggered By (2)

Events that fire this event:

- [\[pre_ftl_planet.GetName\]: Implant Malfunctions](https://www.stnewhorizons.org/ai/events/observation.1201.md) (`observation.1201`) - via option 2 "It is not our problem."
- [\[pre_ftl_planet.GetName\]: Implants Not Removed](https://www.stnewhorizons.org/ai/events/observation.1203.md) (`observation.1203`) - via option 1 "How could this have happened?"

## Triggers (1)

Events this event fires:

- [\[pre_ftl_planet.GetName\]: Implants Embraced](https://www.stnewhorizons.org/ai/events/observation.1205.md) (`observation.1205`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`observation.1200`](https://www.stnewhorizons.org/ai/events/observation.1200.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1200`](https://www.stnewhorizons.org/ai/events/observation.1200.md)
- depth 1: [\[pre_ftl_planet.GetName\]: Implant Malfunctions](https://www.stnewhorizons.org/ai/events/observation.1201.md) (`observation.1201`)
- depth 2: [`observation.1204`](https://www.stnewhorizons.org/ai/events/observation.1204.md) <- **this event**
- depth 3: [\[pre_ftl_planet.GetName\]: Implants Embraced](https://www.stnewhorizons.org/ai/events/observation.1205.md) (`observation.1205`)
- depth 3: [\[pre_ftl_planet.GetName\]: Implants Not Removed](https://www.stnewhorizons.org/ai/events/observation.1203.md) (`observation.1203`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
