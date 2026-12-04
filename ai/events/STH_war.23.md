# STH_war.23

- **Type:** Event
- **ID:** `STH_war.23`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.23](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.23)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_escapePods` ([image](https://www.stnewhorizons.org/pictures/escapePods.webp))
- **Source file:** `STH_war_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is player-controlled
- **None of the following:**
  - **The owner:**
    - Country flag *"sth_war_crashed_ship_complete"* is set
- The owner exists
- The orbited body exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"fleet"*
- **If the following is true:**
  - Target "war country target planet 3" exists
  - **The orbited body:**
    - Is the same as Target "war country target planet 3"
- **Then do:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"flag_ship"* is set
    - **The owner:**
      - Trigger event [STH_war.24](https://www.stnewhorizons.org/ai/events/STH_war.24.md) after 2 days

## Triggers (1)

Events this event fires:

- [Crew Rescued from Planet](https://www.stnewhorizons.org/ai/events/STH_war.24.md) (`STH_war.24`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_war.999`](https://www.stnewhorizons.org/ai/events/STH_war.999.md)
- depth 5: [Safe Return of Our Missing Crew](https://www.stnewhorizons.org/ai/events/STH_war.26.md) (`STH_war.26`)
- depth 6: [Crew Rescued from Planet](https://www.stnewhorizons.org/ai/events/STH_war.24.md) (`STH_war.24`)
- depth 7: [`STH_war.23`](https://www.stnewhorizons.org/ai/events/STH_war.23.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
