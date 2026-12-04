# Ship Explodes with Repair Crew Onboard

- **Type:** Event
- **ID:** `STH_war.30`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.30](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.30)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Ship Explodes with Repair Crew Onboard (text key `STH_war.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_excavation_team` ([image](https://www.stnewhorizons.org/pictures/excavation_team.webp))
- **Source file:** `STH_war_events.txt`

## Description

Whilst attempting to restart the warp core it became quickly apparently the damage was too severe, with little warning the warp core breach. There was no time to evacuate the repair crew. With nothing left to salvage it is time to return to safe territory.

## Options (1)

1. A tragic loss of life.

## Option 1 of 1: A tragic loss of life.

Button text key: `STH_war.30.a`

### Effects

- **The owner:**
  - Trigger event [STH_war.26](https://www.stnewhorizons.org/ai/events/STH_war.26.md) after 2 days
- **The leader:**
  - Gain trait: **Horrified**
- ***Behind the scenes:***
  - **The star system:**
    - **Random System Ambient Object:**
      - **Where:**
        - Has Ambient Object Flag: Sth War Crashed Starship
      - Destroy Ambient Object: This

### Triggers events

- [Safe Return of Our Missing Crew](https://www.stnewhorizons.org/ai/events/STH_war.26.md) (`STH_war.26`)

## Triggered By (1)

Events that fire this event:

- [Ship Salvage Operation](https://www.stnewhorizons.org/ai/events/STH_war.27.md) (`STH_war.27`) - via option 1 "Send in a repair crew."

## Triggers (1)

Events this event fires:

- [Safe Return of Our Missing Crew](https://www.stnewhorizons.org/ai/events/STH_war.26.md) (`STH_war.26`) - from option 1

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_war.999`](https://www.stnewhorizons.org/ai/events/STH_war.999.md)
- depth 5: [Safe Return of Our Missing Crew](https://www.stnewhorizons.org/ai/events/STH_war.26.md) (`STH_war.26`)
- depth 6: [Ship Explodes with Repair Crew Onboard](https://www.stnewhorizons.org/ai/events/STH_war.30.md) (`STH_war.30`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
