# STH_andromeda.1260

- **Type:** Event
- **ID:** `STH_andromeda.1260`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1260](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1260)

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

- Country type is **Extradimensional**
- **Any one of:**
  - **Count Controlled Ship:**
    - **Where:**
      - Ship size is **%N/C%**
    - Count: more than 0
  - **For any country where:**
    - Country type is **Portal Holder**
    - **Count Controlled Ship:**
      - **Where:**
        - Ship size is **%N/C%**
        - Is Within Borders Of: Root
      - Count: more than 0

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_andromeda.1266](https://www.stnewhorizons.org/ai/events/STH_andromeda.1266.md) after 6 days
- **If the following is true:**
  - Num Ships: more than 2000
- **Then do:**
  - Trigger event [STH_andromeda.1260](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md) after 600 days (random delay up to 200 days)
- **Otherwise, if:**
  - **Count Controlled Ship:**
    - **Where:**
      - Ship size is **Invader Starbase**
    - Count: fewer than 1
- **Then do:**
  - Trigger event [STH_andromeda.1265](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md) after 1500 days (random delay up to 200 days)
- **Otherwise, if:**
  - **Count Controlled Ship:**
    - **Where:**
      - Ship size is **Invader Starbase**
    - `count = 1`
- **Then do:**
  - Trigger event [STH_andromeda.1265](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md) after 1300 days (random delay up to 200 days)
- **Otherwise, if:**
  - **Count Controlled Ship:**
    - **Where:**
      - Ship size is **Invader Starbase**
    - `count = 2`
- **Then do:**
  - Trigger event [STH_andromeda.1265](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md) after 1100 days (random delay up to 200 days)
- **Otherwise, if:**
  - **Count Controlled Ship:**
    - **Where:**
      - Ship size is **Invader Starbase**
    - `count = 3`
- **Then do:**
  - Trigger event [STH_andromeda.1265](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md) after 900 days (random delay up to 200 days)
- **Otherwise, if:**
  - **Count Controlled Ship:**
    - **Where:**
      - Ship size is **Invader Starbase**
    - `count = 4`
- **Then do:**
  - Trigger event [STH_andromeda.1265](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md) after 600 days (random delay up to 200 days)
- **Otherwise, if:**
  - **Count Controlled Ship:**
    - **Where:**
      - Ship size is **Invader Starbase**
    - `count = 5`
- **Then do:**
  - Trigger event [STH_andromeda.1265](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md) after 400 days (random delay up to 200 days)
- **Otherwise, if:**
  - **Count Controlled Ship:**
    - **Where:**
      - Ship size is **Invader Starbase**
    - `count = 6`
- **Then do:**
  - Trigger event [STH_andromeda.1265](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md) after 400 days (random delay up to 200 days)
- **Otherwise, if:**
  - **Count Controlled Ship:**
    - **Where:**
      - Ship size is **Invader Starbase**
    - `count = 7`
- **Then do:**
  - Trigger event [STH_andromeda.1265](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md) after 300 days (random delay up to 100 days)
- **Otherwise, if:**
  - **Count Controlled Ship:**
    - **Where:**
      - Ship size is **Invader Starbase**
    - `count = 8`
- **Then do:**
  - Trigger event [STH_andromeda.1265](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md) after 250 days (random delay up to 50 days)
- **Otherwise, if:**
  - **Count Controlled Ship:**
    - **Where:**
      - Ship size is **Invader Starbase**
    - `count = 9`
- **Then do:**
  - Trigger event [STH_andromeda.1265](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md) after 200 days (random delay up to 50 days)
- **Otherwise, if:**
  - **Count Controlled Ship:**
    - **Where:**
      - Ship size is **Invader Starbase**
    - Count: more than 9
- **Then do:**
  - Trigger event [STH_andromeda.1265](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md) after 150 days (random delay up to 50 days)

## Triggered By (5)

Events that fire this event:

- [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`) - via its own effects (not a specific option)
- [`STH_andromeda.1100`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1100.md) - via its own effects (not a specific option)
- [`STH_andromeda.1200`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1200.md) - via its own effects (not a specific option)
- [`STH_andromeda.1260`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md) - via its own effects (not a specific option)
- [`STH_andromeda.1265`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [`STH_andromeda.1260`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md) - from the event's own effects (not a specific option)
- [`STH_andromeda.1265`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1265.md) - from the event's own effects (not a specific option)
- [`STH_andromeda.1266`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1266.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)
- depth 4: [`STH_andromeda.1260`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
