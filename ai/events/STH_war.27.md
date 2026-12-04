# Ship Salvage Operation

- **Type:** Event
- **ID:** `STH_war.27`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.27](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.27)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Ship Salvage Operation (text key `STH_war.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_spaceBattle1` ([image](https://www.stnewhorizons.org/pictures/spaceBattle1.webp))
- **Source file:** `STH_war_events.txt`

## Description

The Captain of the destroyed ship points out that their former vessel contains a number of highly sensitive projects that Starfleet cannot afford to let fall into enemy hands. We cannot allow the ruined vessel to remain salvageable least our enemy obtain crucial research data.

## Options (2)

1. Send in a repair crew.
2. Fire torpedoes at the ship!

## Option 1 of 2: Send in a repair crew.

Button text key: `STH_war.27.a`

### Effects

- **Randomly choose one of:**
  - **70:**
    - Trigger event [STH_war.28](https://www.stnewhorizons.org/ai/events/STH_war.28.md) after 4 days (random delay up to 1 days)
  - **30:**
    - **Randomly choose one of:**
      - **80:**
        - Trigger event [STH_war.29](https://www.stnewhorizons.org/ai/events/STH_war.29.md) after 2 days (random delay up to 1 days)
      - **20:**
        - Trigger event [STH_war.30](https://www.stnewhorizons.org/ai/events/STH_war.30.md) after 3 days (random delay up to 2 days)

### Triggers events

- [Ship Repaired Successfully](https://www.stnewhorizons.org/ai/events/STH_war.28.md) (`STH_war.28`)
- [Unable to Repair Ship](https://www.stnewhorizons.org/ai/events/STH_war.29.md) (`STH_war.29`)
- [Ship Explodes with Repair Crew Onboard](https://www.stnewhorizons.org/ai/events/STH_war.30.md) (`STH_war.30`)

## Option 2 of 2: Fire torpedoes at the ship!

Button text key: `STH_war.27.b`

### Effects

- Trigger event [STH_war.29](https://www.stnewhorizons.org/ai/events/STH_war.29.md) after 1 days
- **The owner:**
  - Set country flag *"sth_war_rescued_ship_1"* (10 days)

### Triggers events

- [Unable to Repair Ship](https://www.stnewhorizons.org/ai/events/STH_war.29.md) (`STH_war.29`)

### Flags set

`sth_war_rescued_ship_1`

## Triggers (3)

Events this event fires:

- [Ship Repaired Successfully](https://www.stnewhorizons.org/ai/events/STH_war.28.md) (`STH_war.28`) - from option 1
- [Unable to Repair Ship](https://www.stnewhorizons.org/ai/events/STH_war.29.md) (`STH_war.29`) - from option 1, option 2
- [Ship Explodes with Repair Crew Onboard](https://www.stnewhorizons.org/ai/events/STH_war.30.md) (`STH_war.30`) - from option 1

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_war.999`](https://www.stnewhorizons.org/ai/events/STH_war.999.md)
- depth 5: [Safe Return of Our Missing Crew](https://www.stnewhorizons.org/ai/events/STH_war.26.md) (`STH_war.26`)
- depth 6: [Ship Repaired Successfully](https://www.stnewhorizons.org/ai/events/STH_war.28.md) (`STH_war.28`)
- depth 7: [Ship Salvage Operation](https://www.stnewhorizons.org/ai/events/STH_war.27.md) (`STH_war.27`) <- **this event**

## Flags set by this event

`sth_war_rescued_ship_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
