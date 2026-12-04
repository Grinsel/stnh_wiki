# STH_investigations.1

- **Type:** Event
- **ID:** `STH_investigations.1`
- **Listed in:** [Events > STH_investigations](https://www.stnewhorizons.org/ai/events/groups/sth-investigations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.1](https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_investigations` (faction: generic, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_investigation_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Has adopted tradition **To Boldly Go**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **20:**
    - **Modifier:**
      - `factor = 0.5`
      - Country flag *"investigation_target_nebula"* is set
    - Trigger event [STH_investigations.2](https://www.stnewhorizons.org/ai/events/STH_investigations.2.md) after 100 days
  - **20:**
    - **Modifier:**
      - `factor = 0.5`
      - Country flag *"investigation_target_blackhole"* is set
    - Trigger event [STH_investigations.8](https://www.stnewhorizons.org/ai/events/STH_investigations.8.md) after 100 days
  - **60:**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (2)

Events this event fires:

- [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.2.md) (`STH_investigations.2`) - from the event's own effects (not a specific option)
- [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.8.md) (`STH_investigations.8`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_investigations.1`](https://www.stnewhorizons.org/ai/events/STH_investigations.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_investigations.1`](https://www.stnewhorizons.org/ai/events/STH_investigations.1.md) <- **this event**
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.2.md) (`STH_investigations.2`)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.8.md) (`STH_investigations.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
