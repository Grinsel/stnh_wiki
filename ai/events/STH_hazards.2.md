# STH_hazards.2

- **Type:** Event
- **ID:** `STH_hazards.2`
- **Listed in:** [Events > STH_hazards](https://www.stnewhorizons.org/ai/events/groups/sth-hazards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hazards&selectedEvent=STH_hazards.2](https://www.stnewhorizons.org/events.html?namespace=STH_hazards&selectedEvent=STH_hazards.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hazards` (faction: generic, category: misc, 8 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hazard_events.txt`

## Trigger Conditions

The event can only fire if:

- The star system exists
- **The fleet:**
  - **The star system:**
    - Star flag *"badlands"* is set
- **None of these:**
  - **The owner:**
    - Country flag *"maquisRebels"* is set
    - Country flag *"bajor_occupation_country"* is set
    - Country flag *"bajoran_republic"* is set
  - **The fleet:**
    - The leader exists
    - **The leader:**
      - Has Total Skill: at most 5

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **60:**
    - Trigger event [STH_hazards.2](https://www.stnewhorizons.org/ai/events/STH_hazards.2.md) after 10 days
  - **30:**
    - **Modifier:**
      - `factor = 3`
      - Is Small Ship Size: **yes**
    - **Modifier:**
      - `factor = 2`
      - Is Medium Ship Size: **yes**
    - Trigger event [STH_hazards.3](https://www.stnewhorizons.org/ai/events/STH_hazards.3.md) after 10 days
  - **10:**
    - **Modifier:**
      - `factor = 4`
      - Is Small Ship Size: **yes**
    - **Modifier:**
      - `factor = 2`
      - Is Medium Ship Size: **yes**
    - Trigger event [STH_hazards.4](https://www.stnewhorizons.org/ai/events/STH_hazards.4.md) after 10 days
  - **1:**
    - **Modifier:**
      - `factor = 5`
      - Is Small Ship Size: **yes**
    - **Modifier:**
      - `factor = 2`
      - Is Medium Ship Size: **yes**
    - Trigger event [STH_hazards.5](https://www.stnewhorizons.org/ai/events/STH_hazards.5.md) after 10 days

## Triggered By (2)

Events that fire this event:

- [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md) - via its own effects (not a specific option)
- [`STH_hazards.2`](https://www.stnewhorizons.org/ai/events/STH_hazards.2.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [`STH_hazards.2`](https://www.stnewhorizons.org/ai/events/STH_hazards.2.md) - from the event's own effects (not a specific option)
- [\[badlands_ship_damaged_minor.GetName\] damaged in Hostile Region](https://www.stnewhorizons.org/ai/events/STH_hazards.3.md) (`STH_hazards.3`) - from the event's own effects (not a specific option)
- [\[badlands_ship_damaged_major.GetName\] suffers serious damage in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.4.md) (`STH_hazards.4`) - from the event's own effects (not a specific option)
- [\[badlands_ship_destroyed.GetName\] lost in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.5.md) (`STH_hazards.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md)
- depth 1: [`STH_hazards.2`](https://www.stnewhorizons.org/ai/events/STH_hazards.2.md) <- **this event**
- depth 1: [\[badlands_ship_damaged_minor.GetName\] damaged in Hostile Region](https://www.stnewhorizons.org/ai/events/STH_hazards.3.md) (`STH_hazards.3`)
- depth 1: [\[badlands_ship_damaged_major.GetName\] suffers serious damage in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.4.md) (`STH_hazards.4`)
- depth 1: [\[badlands_ship_destroyed.GetName\] lost in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.5.md) (`STH_hazards.5`)
- depth 1: [Ship Lost in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.7.md) (`STH_hazards.7`)
- depth 2: [Crew Recovered](https://www.stnewhorizons.org/ai/events/STH_hazards.6.md) (`STH_hazards.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
