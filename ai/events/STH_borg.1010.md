# STH_borg.1010

- **Type:** Event
- **ID:** `STH_borg.1010`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1010](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is AI-controlled
- Is Borg Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"borg"*
- **The species:**
  - Remember this globally as target *"borgSpecies"*
- **The capital planet:**
  - Remember this as target *"unimatrix_main"*
- **The capital planet:**
  - **The star system:**
    - Set star flag *"unicomplex_4"*
    - **Spawn Megastructure:**
      - Name: Unicomplex Expansion Location
      - Type: Unfinished Unicomplex Section
      - +216 Orbit Angle
      - +100 Orbit Distance
      - Owner: Event Target:Borg
      - Graphical Culture: Event Target:Borg
      - Planet: Event Target:Unimatrix Main
    - **Spawn Megastructure:**
      - Name: Unicomplex Expansion Location
      - Type: Unfinished Unicomplex Section
      - +288 Orbit Angle
      - +100 Orbit Distance
      - Owner: Event Target:Borg
      - Graphical Culture: Event Target:Borg
      - Planet: Event Target:Unimatrix Main
- **Every Owned Megastructure:**
  - Remember this as target *"megastructure"*
  - **Target "borg":**
    - Trigger event [STH_borg.1001](https://www.stnewhorizons.org/ai/events/STH_borg.1001.md)

## Triggers (1)

Events this event fires:

- [`STH_borg.1001`](https://www.stnewhorizons.org/ai/events/STH_borg.1001.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_borg.1010`](https://www.stnewhorizons.org/ai/events/STH_borg.1010.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.1010`](https://www.stnewhorizons.org/ai/events/STH_borg.1010.md) <- **this event**
- depth 1: [`STH_borg.1001`](https://www.stnewhorizons.org/ai/events/STH_borg.1001.md)

## Flags set by this event

`unicomplex_4`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
