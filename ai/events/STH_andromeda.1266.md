# STH_andromeda.1266

- **Type:** Event
- **ID:** `STH_andromeda.1266`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1266](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1266)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_andromedan_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **Count Controlled Ship:**
    - **Where:**
      - Ship size is **%N/C%**
    - Count: more than 0
  - **For any country where:**
    - **All of:**
      - Country type is **Portal Holder**
      - **Count Controlled Ship:**
        - **Where:**
          - Ship size is **%N/C%**
          - Is Within Borders Of: Root
        - Count: more than 0
- **Count Controlled Ship:**
  - **Where:**
    - Ship size is **%N/C%**
  - Count: fewer than 3

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country type is **Portal Holder**
  - **Random Controlled Ship:**
    - **Where:**
      - Ship size is **%N/C%**
      - Is Within Borders Of: Root
    - Remember this as target *"dimensional_portal"*
- **Random Controlled Ship:**
  - **Where:**
    - Ship size is **%N/C%**
  - Remember this as target *"dimensional_portal"*
- **If the following is true:**
  - Country type is **Extradimensional**
- **Then do:**
  - **Repeat while:**
    - `count = 2`
    - **Create a new fleet:**
      - **Effect:**
        - Transfer ownership to: ROOT
        - **Create a new ship:**
          - Name:
          - Random Existing Design: Construction Ship
          - Graphical Culture: Andromedan 01
        - **Set Location:**
          - **Target:** event_target:dimensional_portal
          - +5 Distance
          - Angle:

## Triggered By (2)

Events that fire this event:

- [`STH_andromeda.1260`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md) - via its own effects (not a specific option)
- [`STH_andromeda.1267`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1267.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)
- depth 4: [`STH_andromeda.1260`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md)
- depth 5: [`STH_andromeda.1266`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1266.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
