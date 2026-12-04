# STH_distress_call_event.4001

- **Type:** Event
- **ID:** `STH_distress_call_event.4001`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.4001](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.4001)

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

- The source exists
- **The source:**
  - Country flag *"ambush_pirates_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_distress_call_event.4001 - Pirates Destroyed"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"distress_call_ambushed"* is set
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_distress_call_event.4002](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.4002.md) after 2 days (random delay up to 5 days)
    - **50:**
      - Trigger event [STH_distress_call_event.4003](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.4003.md) after 2 days (random delay up to 5 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"ambush_pirates_country"* is set
  - Destroy country: yes

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (2)

Events this event fires:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.4002.md) (`STH_distress_call_event.4002`) - from the event's own effects (not a specific option)
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.4003.md) (`STH_distress_call_event.4003`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_distress_call_event.4001`](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.4001.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_distress_call_event.4001`](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.4001.md) <- **this event**
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.4002.md) (`STH_distress_call_event.4002`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.4003.md) (`STH_distress_call_event.4003`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
