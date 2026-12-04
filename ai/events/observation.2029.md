# observation.2029

- **Type:** Event
- **ID:** `observation.2029`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2029](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2029)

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

- **Random Observed Pre Ftl Within Border:**
  - **Where:**
    - Is Under Societal Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
  - Remember this as target *"pre_ftl_country"*
- **Randomly choose one of:**
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Has **Fanatic Xenophobe** ethic
    - Trigger event [observation.2030](https://www.stnewhorizons.org/ai/events/observation.2030.md)
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Is Xenophobe
    - Trigger event [observation.2031](https://www.stnewhorizons.org/ai/events/observation.2031.md)
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Is Militarist
    - Trigger event [observation.2032](https://www.stnewhorizons.org/ai/events/observation.2032.md)
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Is Pacifist
    - Trigger event [observation.2033](https://www.stnewhorizons.org/ai/events/observation.2033.md)
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Is Egalitarian
    - Trigger event [observation.2034](https://www.stnewhorizons.org/ai/events/observation.2034.md)
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Is Authoritarian
    - Trigger event [observation.2035](https://www.stnewhorizons.org/ai/events/observation.2035.md)
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Is Spiritualist
    - Trigger event [observation.2036](https://www.stnewhorizons.org/ai/events/observation.2036.md)
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Is Materialist
    - Trigger event [observation.2037](https://www.stnewhorizons.org/ai/events/observation.2037.md)
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Has **Fanatic Militarist** ethic
    - Trigger event [observation.2038](https://www.stnewhorizons.org/ai/events/observation.2038.md)
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Has **Fanatic Pacifist** ethic
    - Trigger event [observation.2039](https://www.stnewhorizons.org/ai/events/observation.2039.md)
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Has **Fanatic Spiritualist** ethic
    - Trigger event [observation.2040](https://www.stnewhorizons.org/ai/events/observation.2040.md)
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Has **Fanatic Materialist** ethic
    - Trigger event [observation.2041](https://www.stnewhorizons.org/ai/events/observation.2041.md)
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Has **Fanatic Authoritarian** ethic
    - Trigger event [observation.2042](https://www.stnewhorizons.org/ai/events/observation.2042.md)
  - **1:**
    - **Modifier:**
      - `factor = 0.5`
      - **Target "pre ftl country":**
        - Has **Fanatic Egalitarian** ethic
    - Trigger event [observation.2043](https://www.stnewhorizons.org/ai/events/observation.2043.md)

## Triggers (14)

Events this event fires:

- [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2030.md) (`observation.2030`) - from the event's own effects (not a specific option)
- [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2031.md) (`observation.2031`) - from the event's own effects (not a specific option)
- [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2032.md) (`observation.2032`) - from the event's own effects (not a specific option)
- [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2033.md) (`observation.2033`) - from the event's own effects (not a specific option)
- [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2034.md) (`observation.2034`) - from the event's own effects (not a specific option)
- [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2035.md) (`observation.2035`) - from the event's own effects (not a specific option)
- [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2036.md) (`observation.2036`) - from the event's own effects (not a specific option)
- [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2037.md) (`observation.2037`) - from the event's own effects (not a specific option)
- [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2038.md) (`observation.2038`) - from the event's own effects (not a specific option)
- [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2039.md) (`observation.2039`) - from the event's own effects (not a specific option)
- [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2040.md) (`observation.2040`) - from the event's own effects (not a specific option)
- [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2041.md) (`observation.2041`) - from the event's own effects (not a specific option)
- [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2042.md) (`observation.2042`) - from the event's own effects (not a specific option)
- [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2043.md) (`observation.2043`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md) <- **this event**
- depth 1: [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2030.md) (`observation.2030`)
- depth 1: [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2031.md) (`observation.2031`)
- depth 1: [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2032.md) (`observation.2032`)
- depth 1: [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2033.md) (`observation.2033`)
- depth 1: [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2034.md) (`observation.2034`)
- depth 1: [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2035.md) (`observation.2035`)
- depth 1: [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2036.md) (`observation.2036`)
- depth 1: [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2037.md) (`observation.2037`)
- depth 1: [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2038.md) (`observation.2038`)
- depth 1: [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2039.md) (`observation.2039`)
- depth 1: [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2040.md) (`observation.2040`)
- depth 1: [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2041.md) (`observation.2041`)
- depth 1: [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2042.md) (`observation.2042`)
- depth 1: [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2043.md) (`observation.2043`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
