# Crew Rescued from Planet

- **Type:** Event
- **ID:** `STH_war.24`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.24](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Crew Rescued from Planet (text key `STH_war.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_escapePods` ([image](https://www.stnewhorizons.org/pictures/escapePods.webp))
- **Source file:** `STH_war_events.txt`

## Description

Fantastic news from Admiral \[rescue_leader.GetName\], they have reported that they have successfully rescued the survivors, this is great news and will bolster the morale of our crews on the front line.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"on_rescue_misson"* is set
    - Fleet flag *"flag_ship"* is set
    - The leader exists
  - Remember this as target *"rescue_ship_1"*
- **Pick a random owned leader:**
  - **Where:**
    - Is the same as The previous scope
  - Set leader flag *"tagged"*
- Remember this as target *"fleet_leader"*

## Options (1)

1. Bring our people home.

## Option 1 of 1: Bring our people home.

Button text key: `STH_war.24.a`

### Effects

- **The owner:**
  - Set country flag *"sth_war_crashed_starship_rescue_inprogress"*
- **The owner:**
  - Trigger event [STH_war.26](https://www.stnewhorizons.org/ai/events/STH_war.26.md)
- **Target "fleet leader":**
  - +1000 Add Experience

### Triggers events

- [Safe Return of Our Missing Crew](https://www.stnewhorizons.org/ai/events/STH_war.26.md) (`STH_war.26`)

### Flags set

`sth_war_crashed_starship_rescue_inprogress`

## Triggered By (1)

Events that fire this event:

- [`STH_war.23`](https://www.stnewhorizons.org/ai/events/STH_war.23.md) - via its own effects (not a specific option)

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
- depth 6: [Crew Rescued from Planet](https://www.stnewhorizons.org/ai/events/STH_war.24.md) (`STH_war.24`) <- **this event**

## Flags set by this event

`sth_war_crashed_starship_rescue_inprogress`, `tagged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
