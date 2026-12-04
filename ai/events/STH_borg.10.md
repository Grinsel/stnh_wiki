# STH_borg.10

- **Type:** Event
- **ID:** `STH_borg.10`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.10](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.10)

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

- Is an Assimilator empire
- Has policy: *"twoyearly_ON"*
- **Any one of:**
  - Stored Physics Points: more than 0
  - Stored Society Points: more than 0
  - Stored Engineering Points: more than 0
- Num Species: at least 5

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"borg_assimilated_physics_research"*
- Remove country flag *"borg_assimilated_society_research"*
- Remove country flag *"borg_assimilated_engineering_research"*
- Remove country flag *"borg_research_conversion_physics"*
- Remove country flag *"borg_research_conversion_society"*
- Remove country flag *"borg_research_conversion_engineering"*
- Trigger event [STH_borg.8](https://www.stnewhorizons.org/ai/events/STH_borg.8.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_borg.10`](https://www.stnewhorizons.org/ai/events/STH_borg.10.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.10`](https://www.stnewhorizons.org/ai/events/STH_borg.10.md) <- **this event**
- depth 1: [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.8.md) (`STH_borg.8`)
- depth 2: [Data Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.9.md) (`STH_borg.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
