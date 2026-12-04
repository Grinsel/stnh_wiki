# STH_distress_call_event.5000

- **Type:** Event
- **ID:** `STH_distress_call_event.5000`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.5000](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.5000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_distress_call_event.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: more than 5
- Has Normal Events: **yes**
- Is a normal country
- Is player-controlled
- **Any Planet Within Border:**
  - **The star system:**
    - **None of the following:**
      - **Any System Planet:**
        - Is the same as The root scope -> The capital planet
  - Is not a colony
  - Is Star: **no**
- **Not:** Country flag *"distress_call_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **70:**
    - Trigger event [STH_distress_call_event.1](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1.md) after 10 days (random delay up to 5 days)
  - **30:**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (1)

Events this event fires:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1.md) (`STH_distress_call_event.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_distress_call_event.5000`](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.5000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_distress_call_event.5000`](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.5000.md) <- **this event**
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1.md) (`STH_distress_call_event.1`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
