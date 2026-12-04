# STH_war.999

- **Type:** Event
- **ID:** `STH_war.999`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.999](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.999)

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

- Is player-controlled
- **Any one of:**
  - Country flag *"sth_war_planet_occupied"* is set
  - Country flag *"sth_war_planet_ongoing"* is set
  - Country flag *"war_target"* is set
  - Country flag *"war_country_enemy"* is set
  - Country flag *"sth_war_planet_reject"* is set
  - Country flag *"sth_war_cleanup_pending"* is set
  - Target "defectorLeader" exists
  - Target "defectorLeader2" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"sth_war_cleanup_pending"* is set
- **Then do:**
  - Set country flag *"sth_war_cleanup_pending"*
  - Trigger event [STH_war.998](https://www.stnewhorizons.org/ai/events/STH_war.998.md) after 1 days

## Triggered By (5)

Events that fire this event:

- [Safe Return of Our Missing Crew](https://www.stnewhorizons.org/ai/events/STH_war.15.md) (`STH_war.15`) - via option 1 "Fantastic!"
- [Safe Return of Our Missing Crew](https://www.stnewhorizons.org/ai/events/STH_war.26.md) (`STH_war.26`) - via option 1 "A great victory."
- [`STH_war.9951`](https://www.stnewhorizons.org/ai/events/STH_war.9951.md) - via its own effects (not a specific option)
- [`STH_war.9961`](https://www.stnewhorizons.org/ai/events/STH_war.9961.md) - via its own effects (not a specific option)
- [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_war.998`](https://www.stnewhorizons.org/ai/events/STH_war.998.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_war.999`](https://www.stnewhorizons.org/ai/events/STH_war.999.md) <- **this event**

## Flags set by this event

`sth_war_cleanup_pending`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
