# Borg Technology Investigated

- **Type:** Event
- **ID:** `STH_relics_flavour.2160`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2160](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2160)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Borg Technology Investigated (text key `STH_relics_flavour.2160.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Our engineerings have been investigating the Borg fragment and managed to retrieve some useful research from the section of the Cube we retrieved. This should provide a great interest to our scientists.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_relics_flavour.2160.a`

### Effects

- **Randomly choose one of:**
  - **10:**
    - **The owner:**
      - Small Scaling Unity Reward: **yes**
  - **7:**
    - **The owner:**
      - Medium Scaling Unity Reward: **yes**
  - **3:**
    - **The owner:**
      - Large Scaling Unity Reward: **yes**
  - **1:**
    - **The owner:**
      - Trigger event [STH_borg.5001](https://www.stnewhorizons.org/ai/events/STH_borg.5001.md) after 3 days
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
    - **20:**
      - Trigger event [STH_relics_flavour.2161](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2161.md) after 5 days

### Triggers events

- [Borg Transwarp Node Discovered](https://www.stnewhorizons.org/ai/events/STH_borg.5001.md) (`STH_borg.5001`)
- [Scientists Assimilated](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2161.md) (`STH_relics_flavour.2161`)

## Triggers (2)

Events this event fires:

- [Borg Transwarp Node Discovered](https://www.stnewhorizons.org/ai/events/STH_borg.5001.md) (`STH_borg.5001`) - from option 1
- [Scientists Assimilated](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2161.md) (`STH_relics_flavour.2161`) - from option 1

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_borg.5000`](https://www.stnewhorizons.org/ai/events/STH_borg.5000.md)
- depth 5: [Borg Transwarp Node Discovered](https://www.stnewhorizons.org/ai/events/STH_borg.5001.md) (`STH_borg.5001`)
- depth 6: [Borg Technology Investigated](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2160.md) (`STH_relics_flavour.2160`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
