# STH_war.14

- **Type:** Event
- **ID:** `STH_war.14`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.14](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.14)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Trigger Conditions

The event can only fire if:

- The owner exists
- **The owner:**
  - **Not:** Country flag *"sth_war_crashed_ship_complete"* is set
- Fleet flag *"sth_war_ship_rescued_crew"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"fleet"*
- **If the following is true:**
  - The owner -> The capital planet exists
  - **The orbited body:**
    - Is the same as The owner -> The capital planet
  - **The leader:**
    - Leader flag *"sth_war_ship_rescue_leader"* is set
- **Then do:**
  - **The owner:**
    - Trigger event [STH_war.15](https://www.stnewhorizons.org/ai/events/STH_war.15.md) after 2 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_enter_orbit`

## Triggers (1)

Events this event fires:

- [Safe Return of Our Missing Crew](https://www.stnewhorizons.org/ai/events/STH_war.15.md) (`STH_war.15`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_war.999`](https://www.stnewhorizons.org/ai/events/STH_war.999.md)
- depth 5: [Safe Return of Our Missing Crew](https://www.stnewhorizons.org/ai/events/STH_war.15.md) (`STH_war.15`)
- depth 6: [`STH_war.14`](https://www.stnewhorizons.org/ai/events/STH_war.14.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
