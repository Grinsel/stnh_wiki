# anomaly.212

- **Type:** Event
- **ID:** `anomaly.212`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.212](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.212)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `anomaly_events_3.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new country:**
  - Name: NAME 5th Dimensionalists
  - Type: Faction
  - **Effect:**
    - Establish Communications No Message: Root.Owner
    - **Establish Contact:**
      - Who: Root.Owner
      - Location: Root.Fleet.Solar System
    - Remember this as target *"dimensional"*
    - **Create a new fleet:**
      - Name: NAME From Beyond
      - **Effect:**
        - Transfer ownership to: The previous scope
        - **Create a new ship:**
          - Name: NAME Ship Of Unknown Origin
          - Design: NAME Dagger
          - Graphical Culture: Pirate 01
          - Prefix: **no**
        - Set Location: Event Target:Dimensional Planet
    - **Set Faction Hostility:**
      - Become hostile towards yes

## Triggered By (1)

Events that fire this event:

- [Dimensional Drift](https://www.stnewhorizons.org/ai/events/anomaly.211.md) (`anomaly.211`) - via option 2 "The safety of the \[Root.Owner.GetSpeciesAdj\] people hinges on their destruction.", option 3 "The safety of the \[Root.Owner.GetSpeciesNamePlural\] hinges on their destruction."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Dimensional Pocket](https://www.stnewhorizons.org/ai/events/anomaly.210.md) (`anomaly.210`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Dimensional Pocket](https://www.stnewhorizons.org/ai/events/anomaly.210.md) (`anomaly.210`)
- depth 1: [Dimensional Drift](https://www.stnewhorizons.org/ai/events/anomaly.211.md) (`anomaly.211`)
- depth 2: [`anomaly.212`](https://www.stnewhorizons.org/ai/events/anomaly.212.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
