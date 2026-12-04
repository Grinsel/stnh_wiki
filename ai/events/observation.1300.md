# observation.1300

- **Type:** Event
- **ID:** `observation.1300`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1300](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1300)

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
  - **Not:** Country flag *"observation_1300_fired"* is set
  - Is Regular Pre Ftl: **yes**
  - **The capital planet:**
    - Has Observation Outpost: **yes**
    - **Observation Outpost:**
      - Has Mission: Specimen Collection

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"observation_1300_fired"* (20 years)
  - Remember this as target *"pre_ftl_country"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
    - **Observation Outpost Owner:**
      - Trigger event [observation.1301](https://www.stnewhorizons.org/ai/events/observation.1301.md)
  - **Randomly choose one of:**
    - **25:**
      - Set country flag *"xenophobe"* (30 days)
      - **Modifier:**
        - `factor = 0`
        - **Target "pre ftl country":**
          - Is Xenophobe
    - **25:**
      - Set country flag *"xenophile"* (30 days)
      - **Modifier:**
        - `factor = 0`
        - **Target "pre ftl country":**
          - Is Xenophile
    - **25:**
      - Set country flag *"spiritualist"* (30 days)
      - **Modifier:**
        - `factor = 0`
        - **Target "pre ftl country":**
          - Is Spiritualist OR Has origin **Mechanist**
    - **25:**
      - Set country flag *"materialist"* (30 days)
      - **Modifier:**
        - `factor = 0`
        - **Target "pre ftl country":**
          - Is Materialist

## Triggers (1)

Events this event fires:

- [\[pre_ftl_planet.GetName\]: Ethic Changes](https://www.stnewhorizons.org/ai/events/observation.1301.md) (`observation.1301`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`observation.1300`](https://www.stnewhorizons.org/ai/events/observation.1300.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1300`](https://www.stnewhorizons.org/ai/events/observation.1300.md) <- **this event**
- depth 1: [\[pre_ftl_planet.GetName\]: Ethic Changes](https://www.stnewhorizons.org/ai/events/observation.1301.md) (`observation.1301`)
- depth 2: [`observation.13011`](https://www.stnewhorizons.org/ai/events/observation.13011.md)

## Flags set by this event

`materialist`, `observation_1300_fired`, `spiritualist`, `xenophile`, `xenophobe`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
