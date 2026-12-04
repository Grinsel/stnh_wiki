# STH_hazards.1

- **Type:** Event
- **ID:** `STH_hazards.1`
- **Listed in:** [Events > STH_hazards](https://www.stnewhorizons.org/ai/events/groups/sth-hazards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hazards&selectedEvent=STH_hazards.1](https://www.stnewhorizons.org/events.html?namespace=STH_hazards&selectedEvent=STH_hazards.1)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_hazards` (faction: generic, category: misc, 8 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hazard_events.txt`

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Star flag *"badlands"* is set OR Star flag *"galactic_barrier"* is set OR Star flag *"hazard_system"* is set
- **None of these:**
  - **The owner:**
    - Country flag *"maquisRebels"* is set
    - Country flag *"bajor_occupation_country"* is set
    - Country flag *"bajoran_republic"* is set
- **For any owned ship where:**
  - **None of these:**
    - Ship flag *"legend_ship"* is set
    - Ship flag *"flag_ship"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Military Ship** OR Ship class is **Science Ship** OR Ship class is **Transport Ship** OR Ship class is **Colony Ship** OR Ship class is **Construction Ship**
  - **Randomly choose one of:**
    - **55:**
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
    - **3:**
      - **Modifier:**
        - `factor = 5`
        - Is Small Ship Size: **yes**
      - **Modifier:**
        - `factor = 2`
        - Is Medium Ship Size: **yes**
      - Trigger event [STH_hazards.5](https://www.stnewhorizons.org/ai/events/STH_hazards.5.md) after 10 days
    - **2:**
      - **Modifier:**
        - `factor = 0`
        - **FROM:**
          - **Not:** Star flag *"badlands"* is set
          - Years passed: fewer than 150
      - Trigger event [STH_hazards.7](https://www.stnewhorizons.org/ai/events/STH_hazards.7.md) after 10 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system_fleet`

## Triggers (5)

Events this event fires:

- [`STH_hazards.2`](https://www.stnewhorizons.org/ai/events/STH_hazards.2.md) - from the event's own effects (not a specific option)
- [\[badlands_ship_damaged_minor.GetName\] damaged in Hostile Region](https://www.stnewhorizons.org/ai/events/STH_hazards.3.md) (`STH_hazards.3`) - from the event's own effects (not a specific option)
- [\[badlands_ship_damaged_major.GetName\] suffers serious damage in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.4.md) (`STH_hazards.4`) - from the event's own effects (not a specific option)
- [\[badlands_ship_destroyed.GetName\] lost in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.5.md) (`STH_hazards.5`) - from the event's own effects (not a specific option)
- [Ship Lost in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.7.md) (`STH_hazards.7`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md) <- **this event**
- depth 1: [`STH_hazards.2`](https://www.stnewhorizons.org/ai/events/STH_hazards.2.md)
- depth 1: [\[badlands_ship_damaged_minor.GetName\] damaged in Hostile Region](https://www.stnewhorizons.org/ai/events/STH_hazards.3.md) (`STH_hazards.3`)
- depth 1: [\[badlands_ship_damaged_major.GetName\] suffers serious damage in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.4.md) (`STH_hazards.4`)
- depth 1: [\[badlands_ship_destroyed.GetName\] lost in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.5.md) (`STH_hazards.5`)
- depth 1: [Ship Lost in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.7.md) (`STH_hazards.7`)
- depth 2: [Crew Recovered](https://www.stnewhorizons.org/ai/events/STH_hazards.6.md) (`STH_hazards.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
