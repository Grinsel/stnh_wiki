# anomaly.3097

- **Type:** Event
- **ID:** `anomaly.3097`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3097](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3097)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `anomaly_events_4.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Faction**
- **The source's source:**
  - Fleet flag *"ransomeer_base_flag"* is set
- **None of the following:**
  - **Reverse Has Relation Flag:**
    - Who: From
    - Flag: Ransomeer Relation

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source:**
    - Country type is **Fail text**
    - Has Established Contact: Root
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
      - **Pick a random country:**
        - **Where:**
          - **Has Relation Flag:**
            - Who: Root
            - Flag: Ransomeer Relation
        - ***Behind the scenes:***
          - Remove Point Of Interest: Ransomeer Poi
        - Trigger event [anomaly.3098](https://www.stnewhorizons.org/ai/events/anomaly.3098.md)
    - **50:**
      - **Pick a random country:**
        - **Where:**
          - **Has Relation Flag:**
            - Who: Root
            - Flag: Ransomeer Relation
        - ***Behind the scenes:***
          - Remove Point Of Interest: Ransomeer Poi
        - Trigger event [anomaly.3099](https://www.stnewhorizons.org/ai/events/anomaly.3099.md)
- **If the following is true:**
  - **The source:**
    - **Any one of:**
      - **Not:** Has Established Contact: Root
      - **Not:** Country type is **Fail text**
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - **Has Relation Flag:**
        - Who: Root
        - Flag: Ransomeer Relation
    - ***Behind the scenes:***
      - Remove Point Of Interest: Ransomeer Poi
    - Trigger event [anomaly.3100](https://www.stnewhorizons.org/ai/events/anomaly.3100.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_victim`

## Triggers (3)

Events this event fires:

- [The Ransomeers: Dust and Echoes](https://www.stnewhorizons.org/ai/events/anomaly.3098.md) (`anomaly.3098`) - from the event's own effects (not a specific option)
- [The Ransomeers: Unexpected Saviors](https://www.stnewhorizons.org/ai/events/anomaly.3099.md) (`anomaly.3099`) - from the event's own effects (not a specific option)
- [The Ransomeers: Assailed](https://www.stnewhorizons.org/ai/events/anomaly.3100.md) (`anomaly.3100`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`anomaly.3097`](https://www.stnewhorizons.org/ai/events/anomaly.3097.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`anomaly.3097`](https://www.stnewhorizons.org/ai/events/anomaly.3097.md) <- **this event**
- depth 1: [The Ransomeers: Dust and Echoes](https://www.stnewhorizons.org/ai/events/anomaly.3098.md) (`anomaly.3098`)
- depth 1: [The Ransomeers: Unexpected Saviors](https://www.stnewhorizons.org/ai/events/anomaly.3099.md) (`anomaly.3099`)
- depth 1: [The Ransomeers: Assailed](https://www.stnewhorizons.org/ai/events/anomaly.3100.md) (`anomaly.3100`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
