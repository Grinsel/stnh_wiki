# Ship Repaired Successfully

- **Type:** Event
- **ID:** `STH_war.28`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.28](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.28)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Ship Repaired Successfully (text key `STH_war.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_starfleetEquinox` ([image](https://www.stnewhorizons.org/pictures/starfleetEquinox.webp))
- **Source file:** `STH_war_events.txt`

## Description

Congratulations, we have successfully restored the ship to working order, but it is in no condition to fight. We must escort it back to Starfleet space.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new fleet:**
  - **Effect:**
    - Transfer ownership to: The root scope -> The owner
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Science Ship
    - Set Fleet Stance: Passive
    - **The owner:**
      - **Create a new leader:**
        - Class: Scientist
        - Sub Type: Survey
        - Name:
        - Species: Owner Species
    - Set Leader: Last Created Leader
  - **Settings:**
    - Can Upgrade: **yes**
    - Can Change Composition: **yes**
    - Uses Naval Capacity: **no**
    - Can Change Leader: **yes**
- **The newly created fleet:**
  - **Set Location:**
    - **Target:** event_target:spawnPlanet
    - +40 Distance
    - +10 Angle
  - Set fleet flag *"sth_war_repaired_ship"*
  - Remember this globally as target *"sth_war_repaired_ship"*

## Options (1)

1. Let's go home.

## Option 1 of 1: Let's go home.

Button text key: `STH_war.28.a`

### Effects

- **The owner:**
  - Trigger event [STH_war.26](https://www.stnewhorizons.org/ai/events/STH_war.26.md) after 2 days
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
- depth 6: [Ship Repaired Successfully](https://www.stnewhorizons.org/ai/events/STH_war.28.md) (`STH_war.28`) <- **this event**

## Flags set by this event

`sth_war_repaired_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
