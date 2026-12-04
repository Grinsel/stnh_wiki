# STH_dominion_flavour.2049

- **Type:** Event
- **ID:** `STH_dominion_flavour.2049`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2049](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2049)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: more than 100
- Is Changeling Empire: **yes**
- The capital planet exists
- **For any owned fleet where:**
  - Ship class is **Military Ship**
  - The leader exists
  - **The leader:**
    - **The species:**
      - Species class is **Gene-Engineered**
    - Is Stnh Commander: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - The leader exists
    - **The leader:**
      - **The species:**
        - Species class is **Gene-Engineered**
      - Is Stnh Commander: **yes**
  - **Randomly choose one of:**
    - **80:**
    - **20:**
      - Trigger event [STH_dominion_flavour.2050](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2050.md) after 30 days (random delay up to 10 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_random_pulse_country`

## Triggers (1)

Events this event fires:

- [Violent Disagreement](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2050.md) (`STH_dominion_flavour.2050`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_dominion_flavour.2049`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2049.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_flavour.2049`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2049.md) <- **this event**
- depth 1: [Violent Disagreement](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2050.md) (`STH_dominion_flavour.2050`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
