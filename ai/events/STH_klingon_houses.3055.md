# STH_klingon_houses.3055

- **Type:** Event
- **ID:** `STH_klingon_houses.3055`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3055](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3055)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"klingon_empire"* is set
  - Has Active Tradition: Soldiers of the Empire
  - **Not:** Country flag *"great_house_war_honours_cooldown"* is set
- **Then do:**
  - Trigger event [STH_klingon_houses.3051](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md)
- **If the following is true:**
  - The source exists
  - **The source:**
    - Country flag *"klingon_empire"* is set
    - Has Active Tradition: Soldiers of the Empire
    - **Not:** Country flag *"great_house_war_honours_cooldown"* is set
- **Then do:**
  - **The source:**
    - Trigger event [STH_klingon_houses.3051](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md)
- **If the following is true:**
  - The source's source exists
  - **The source's source:**
    - Country flag *"klingon_empire"* is set
    - Has Active Tradition: Soldiers of the Empire
    - **Not:** Country flag *"great_house_war_honours_cooldown"* is set
- **Then do:**
  - **The source's source:**
    - Trigger event [STH_klingon_houses.3051](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md)
- **If the following is true:**
  - The source (3rd level) exists
  - **The source (3rd level):**
    - Country flag *"klingon_empire"* is set
    - Has Active Tradition: Soldiers of the Empire
    - **Not:** Country flag *"great_house_war_honours_cooldown"* is set
- **Then do:**
  - **The source (3rd level):**
    - Trigger event [STH_klingon_houses.3051](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_status_quo`
- `on_status_quo_forced`

## Triggers (1)

Events this event fires:

- [`STH_klingon_houses.3051`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_klingon_houses.3051`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md)
- depth 5: [`STH_klingon_houses.3055`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3055.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
