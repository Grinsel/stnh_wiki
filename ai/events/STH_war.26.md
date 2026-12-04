# Safe Return of Our Missing Crew

- **Type:** Event
- **ID:** `STH_war.26`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.26](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Safe Return of Our Missing Crew (text key `STH_war.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationEarth` ([image](https://www.stnewhorizons.org/pictures/federationEarth.webp))
- **Source file:** `STH_war_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] our rescue fleet has successfully returned to the safe orbit of our homeworld, our medical teams will be able to nurse the crew back to health and return them back to action. As a bonus we were able to recover a treasure trove of minerals that the crew had obtained before they were shot down. This will provide a handy bonus for our war effort.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"sth_war_crashed_ship_complete"* (90 days)

## Options (1)

1. A great victory.

## Option 1 of 1: A great victory.

Button text key: `STH_war.26.a`

### Effects

- **The owner:**
  - Gain Trained Officers +500, Energy Credits +1000, Minerals +5000
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_war.999](https://www.stnewhorizons.org/ai/events/STH_war.999.md)
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_war_ship_rescued_crew"* is set
  - Remove ship flag *"sth_war_ship_rescued_crew"*

### Triggers events

- [`STH_war.999`](https://www.stnewhorizons.org/ai/events/STH_war.999.md)

## Triggered By (4)

Events that fire this event:

- [Crew Rescued from Planet](https://www.stnewhorizons.org/ai/events/STH_war.24.md) (`STH_war.24`) - via option 1 "Bring our people home."
- [Ship Repaired Successfully](https://www.stnewhorizons.org/ai/events/STH_war.28.md) (`STH_war.28`) - via option 1 "Let's go home."
- [Unable to Repair Ship](https://www.stnewhorizons.org/ai/events/STH_war.29.md) (`STH_war.29`) - via option 1 "Salvage what we can."
- [Ship Explodes with Repair Crew Onboard](https://www.stnewhorizons.org/ai/events/STH_war.30.md) (`STH_war.30`) - via option 1 "A tragic loss of life."

## Triggers (1)

Events this event fires:

- [`STH_war.999`](https://www.stnewhorizons.org/ai/events/STH_war.999.md) - from option 1

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_war.999`](https://www.stnewhorizons.org/ai/events/STH_war.999.md)
- depth 5: [Safe Return of Our Missing Crew](https://www.stnewhorizons.org/ai/events/STH_war.26.md) (`STH_war.26`) <- **this event**

## Flags set by this event

`sth_war_crashed_ship_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
