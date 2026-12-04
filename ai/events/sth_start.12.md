# sth_start.12

- **Type:** Event
- **ID:** `sth_start.12`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.12](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **Not:** Has origin **The Great Journey**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The capital planet:**
  - Remember this as target *"species_capital"*
- **Random Owned Species:**
  - **Where:**
    - Is Same Species Class: Root.Owner Main Species
  - **Modify Species:**
    - Species: This
    - Base: None
    - **Effect:**
      - Remember this as target *"temp_species"*
- *Log: "\[This.GetName\] - sth_start.12"*
- **If the following is true:**
  - Target "temp species" exists
- **Then do:**
  - **Change Dominant Species:**
    - Species: Event Target:Temp Species
    - Change All: **yes**

## Triggered By (1)

Events that fire this event:

- [`sth_start.10014`](https://www.stnewhorizons.org/ai/events/sth_start.10014.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`sth_start.10016`](https://www.stnewhorizons.org/ai/events/sth_start.10016.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_start.10016`](https://www.stnewhorizons.org/ai/events/sth_start.10016.md)
- depth 1: [`sth_start.10014`](https://www.stnewhorizons.org/ai/events/sth_start.10014.md)
- depth 2: [`game_start.72`](https://www.stnewhorizons.org/ai/events/game_start.72.md)
- depth 2: [`game_start.73`](https://www.stnewhorizons.org/ai/events/game_start.73.md)
- depth 2: [`sth_start.12`](https://www.stnewhorizons.org/ai/events/sth_start.12.md) <- **this event**
- depth 2: [`sth_start.8`](https://www.stnewhorizons.org/ai/events/sth_start.8.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
