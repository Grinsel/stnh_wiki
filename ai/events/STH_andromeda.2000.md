# STH_andromeda.2000

- **Type:** Event
- **ID:** `STH_andromeda.2000`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.2000](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.2000)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_andromedan_events.txt`

## Trigger Conditions

The event can only fire if:

- Fleet flag *"extradimensional_vanguard_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Queue Actions:**
  - **Find Closest System:**
    - **Trigger:**
      - Id: STH Andromeda.2000.Trigger.1
      - **Any System Planet:**
        - The owner exists
        - **The owner:**
          - Is Hostile: Root.Owner
      - **Distance:**
        - Source: Root
        - Max Distance: at most 200
        - Min Distance: at least 0
    - **Found System:**
      - Move To: THIS
  - **Find Closest Planet:**
    - **Trigger:**
      - Id: STH Andromeda.2000.Trigger.2
      - The owner exists
      - **The owner:**
        - Is Hostile: Root.Owner
    - **Found Planet:**
      - Orbit Planet: THIS

## Triggered By (1)

Events that fire this event:

- [\[andromeda_pre_planet_3.GetName\] under attack](https://www.stnewhorizons.org/ai/events/STH_andromeda.5.md) (`STH_andromeda.5`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [Clues found](https://www.stnewhorizons.org/ai/events/STH_andromeda.3.md) (`STH_andromeda.3`)
- depth 2: [\[andromeda_pre_planet_3.GetName\] under attack](https://www.stnewhorizons.org/ai/events/STH_andromeda.5.md) (`STH_andromeda.5`)
- depth 3: [`STH_andromeda.2000`](https://www.stnewhorizons.org/ai/events/STH_andromeda.2000.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
