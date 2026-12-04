# anomaly.4036

- **Type:** Event
- **ID:** `anomaly.4036`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4036](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4036)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `anomaly_events_5.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Event chain *"star_power_chain"* is active
- **FROM:**
  - Star flag *"some_system_1"* is set OR Star flag *"some_system_2"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **FROM:**
    - Star flag *"some_system_1"* is set
- **Then do:**
  - **FROM:**
    - Remove star flag *"some_system_1"*
  - **The owner:**
    - Remove Point Of Interest: Anomaly.4035.Poi.1
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [anomaly.4037](https://www.stnewhorizons.org/ai/events/anomaly.4037.md)
      - **Pick a random system:**
        - **Where:**
          - Star flag *"some_system_2"* is set
        - Remove star flag *"some_system_2"*
      - **The owner:**
        - Remove Point Of Interest: Anomaly.4035.Poi.2
        - Set country flag *"finished_star_power_chain"*
    - **60:**
      - **The owner:**
        - **Add Event Chain Counter:**
          - Event Chain: Star Power Chain
          - Counter: Systems Visited
          - `amount = 1`
      - **If the following is true:**
        - **The owner:**
          - **None of the following:**
            - **Has Completed Event Chain Counter:**
              - Event Chain: Star Power Chain
              - Counter: Systems Visited
      - **Then do:**
        - Trigger event [anomaly_failure.4037](https://www.stnewhorizons.org/ai/events/anomaly_failure.4037.md)
      - **If the following is true:**
        - **The owner:**
          - **Not:** Country flag *"finished_star_power_chain"* is set
          - **Has Completed Event Chain Counter:**
            - Event Chain: Star Power Chain
            - Counter: Systems Visited
      - **Then do:**
        - **The owner:**
          - Set country flag *"finished_star_power_chain"*
        - Trigger event [anomaly.4037](https://www.stnewhorizons.org/ai/events/anomaly.4037.md)
- **If the following is true:**
  - **FROM:**
    - Star flag *"some_system_2"* is set
- **Then do:**
  - **FROM:**
    - Remove star flag *"some_system_2"*
  - **The owner:**
    - Remove Point Of Interest: Anomaly.4035.Poi.2
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [anomaly.4037](https://www.stnewhorizons.org/ai/events/anomaly.4037.md)
      - **Pick a random system:**
        - **Where:**
          - Star flag *"some_system_1"* is set
        - Remove star flag *"some_system_1"*
      - **The owner:**
        - Remove Point Of Interest: Anomaly.4035.Poi.1
        - Set country flag *"finished_star_power_chain"*
    - **60:**
      - **The owner:**
        - **Add Event Chain Counter:**
          - Event Chain: Star Power Chain
          - Counter: Systems Visited
          - `amount = 1`
      - **If the following is true:**
        - **The owner:**
          - **None of the following:**
            - **Has Completed Event Chain Counter:**
              - Event Chain: Star Power Chain
              - Counter: Systems Visited
      - **Then do:**
        - Trigger event [anomaly_failure.4037](https://www.stnewhorizons.org/ai/events/anomaly_failure.4037.md)
      - **If the following is true:**
        - **The owner:**
          - **Not:** Country flag *"finished_star_power_chain"* is set
          - **Has Completed Event Chain Counter:**
            - Event Chain: Star Power Chain
            - Counter: Systems Visited
      - **Then do:**
        - **The owner:**
          - Set country flag *"finished_star_power_chain"*
        - Trigger event [anomaly.4037](https://www.stnewhorizons.org/ai/events/anomaly.4037.md)

## Triggers (2)

Events this event fires:

- [Fire of the Furnace](https://www.stnewhorizons.org/ai/events/anomaly.4037.md) (`anomaly.4037`) - from the event's own effects (not a specific option)
- [Fire of the Furnace](https://www.stnewhorizons.org/ai/events/anomaly_failure.4037.md) (`anomaly_failure.4037`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`anomaly.4036`](https://www.stnewhorizons.org/ai/events/anomaly.4036.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`anomaly.4036`](https://www.stnewhorizons.org/ai/events/anomaly.4036.md) <- **this event**
- depth 1: [Fire of the Furnace](https://www.stnewhorizons.org/ai/events/anomaly.4037.md) (`anomaly.4037`)
- depth 1: [Fire of the Furnace](https://www.stnewhorizons.org/ai/events/anomaly_failure.4037.md) (`anomaly_failure.4037`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `star_power_chain`

- **Title:** none in the data
- **Counters:** `systems_visited_poi` (goal 2)
- **Picture:** `GFX_evt_star_yellow`
- **Source file:** `00_event_chains_3.txt`
- **Other events referring to it (2):** [Fire of the Furnace](https://www.stnewhorizons.org/ai/events/anomaly.4035.md) (`anomaly.4035`), [Fire of the Furnace](https://www.stnewhorizons.org/ai/events/anomaly.4038.md) (`anomaly.4038`)

## Flags set by this event

`finished_star_power_chain`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
