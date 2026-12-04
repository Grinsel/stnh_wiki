# STH_war.994

- **Type:** Event
- **ID:** `STH_war.994`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.994](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.994)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"sth_war_status_quo_pending"* is set OR Country flag *"sth_war_lost_pending"* is set OR Country flag *"sth_war_won_pending"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"sth_war_status_quo_pending"* is set
- **Then do:**
  - Remove country flag *"sth_war_status_quo_pending"*
  - Trigger event [STH_war.9951](https://www.stnewhorizons.org/ai/events/STH_war.9951.md)
- **If the following is true:**
  - Country flag *"sth_war_lost_pending"* is set
- **Then do:**
  - Remove country flag *"sth_war_lost_pending"*
  - Trigger event [STH_war.9961](https://www.stnewhorizons.org/ai/events/STH_war.9961.md)
- **If the following is true:**
  - Country flag *"sth_war_won_pending"* is set
- **Then do:**
  - Remove country flag *"sth_war_won_pending"*
  - Trigger event [STH_war.9971](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Triggers (3)

Events this event fires:

- [`STH_war.9951`](https://www.stnewhorizons.org/ai/events/STH_war.9951.md) - from the event's own effects (not a specific option)
- [`STH_war.9961`](https://www.stnewhorizons.org/ai/events/STH_war.9961.md) - from the event's own effects (not a specific option)
- [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_war.994`](https://www.stnewhorizons.org/ai/events/STH_war.994.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
