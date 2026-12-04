# STH_tribbles.1

- **Type:** Event
- **ID:** `STH_tribbles.1`
- **Listed in:** [Events > STH_tribbles](https://www.stnewhorizons.org/ai/events/groups/sth-tribbles.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.1](https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tribbles` (faction: generic, category: anomaly, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Source file:** `STH_anomaly_TroubleWithTribbles.txt`

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"klingon_empire"* is set
  - Country flag *"the_borg_collective"* is set
  - Country flag *"undine_vanguard"* is set
  - Country flag *"tribble_hunt_started"* is set
  - Global flag *"tribbles_tribbles"* is set
- **For any owned planet where:**
  - **Any one of:**
    - Has active modifier **Class M (Prairie)**
    - Has active modifier **Class M (Tropical)**
    - Has active modifier **Class Q (Variable)**
    - Has active modifier **Class M (Steppe)**
    - Has active modifier **Class M (Subtropical)**
    - Has active modifier **Class M (Oasis)**
    - Has active modifier **Class M (Savannah)**
    - Has active modifier **Class M (Mediterranean)**
  - Is not the capital
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 190
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 15

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **70:**
  - **30:**
    - Trigger event [STH_tribbles.2](https://www.stnewhorizons.org/ai/events/STH_tribbles.2.md) after 30 days (random delay up to 25 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [Troublesome Tribbles](https://www.stnewhorizons.org/ai/events/STH_tribbles.2.md) (`STH_tribbles.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_tribbles.1`](https://www.stnewhorizons.org/ai/events/STH_tribbles.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tribbles.1`](https://www.stnewhorizons.org/ai/events/STH_tribbles.1.md) <- **this event**
- depth 1: [Troublesome Tribbles](https://www.stnewhorizons.org/ai/events/STH_tribbles.2.md) (`STH_tribbles.2`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
