# espionage.2

- **Type:** Event
- **ID:** `espionage.2`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.2](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nemesis_espionage_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Active Spynetwork: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **80:**
  - **2:**
    - **Modifier:**
      - `factor = 3`
      - Country flag *"has_disavowed_operative"* is set
    - Trigger event [espionage.1000](https://www.stnewhorizons.org/ai/events/espionage.1000.md)
  - **2:**
    - **Modifier:**
      - `factor = 0`
      - Is not a Gestalt Consciousness
    - Trigger event [espionage.1030](https://www.stnewhorizons.org/ai/events/espionage.1030.md)
  - **2:**
    - **Modifier:**
      - `factor = 0`
      - Nemesis DLC not installed
    - Trigger event [espionage.1040](https://www.stnewhorizons.org/ai/events/espionage.1040.md)
  - **1:**
    - Trigger event [espionage.1050](https://www.stnewhorizons.org/ai/events/espionage.1050.md)
  - **1:**
    - Trigger event [espionage.1060](https://www.stnewhorizons.org/ai/events/espionage.1060.md)

## Triggers (5)

Events this event fires:

- [`espionage.1000`](https://www.stnewhorizons.org/ai/events/espionage.1000.md) - from the event's own effects (not a specific option)
- [Hiding in Vivid Sight](https://www.stnewhorizons.org/ai/events/espionage.1030.md) (`espionage.1030`) - from the event's own effects (not a specific option)
- [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`) - from the event's own effects (not a specific option)
- [Finders Keepers](https://www.stnewhorizons.org/ai/events/espionage.1050.md) (`espionage.1050`) - from the event's own effects (not a specific option)
- [Stray Communiqué](https://www.stnewhorizons.org/ai/events/espionage.1060.md) (`espionage.1060`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
