# Time Crystal Experiments

- **Type:** Event
- **ID:** `STH_relics_flavour.1314`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1314](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1314)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Time Crystal Experiments (text key `STH_relics_flavour.1314.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_timecrystal` ([image](https://www.stnewhorizons.org/pictures/time_crystal.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

The time crystal device has proved valuable, allowing scientists within the \[Root.GetName\] to undertake dangerous and otherwise lethal experiments with no regard for safety measures.

By repeatedly testing volatile processes, scientists have made small breakthroughs within particular fields, however one experiment did damage the time crystal slightly causing the experiments to come to an early end.

The results should be available for perusal shortly, whilst the crystal goes in for repairs.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_relics_flavour.1314.a`

### Effects

- **Randomly choose one of:**
  - **5:**
    - **The owner:**
      - **Medium Scaling Research Reward:**
        - Research Type: Physics Research
  - **5:**
    - **The owner:**
      - **Medium Scaling Research Reward:**
        - Research Type: Society Research
  - **5:**
    - **The owner:**
      - **Medium Scaling Research Reward:**
        - Research Type: Engineering Research
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **5:**
    - **5:**
      - Trigger event [STH_relics_flavour.1302](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1302.md) after 21 days

### Triggers events

- [Time Crystal Device Destroyed](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1302.md) (`STH_relics_flavour.1302`)

## Triggered By (1)

Events that fire this event:

- [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`) - via option 5 "Attempt rare experiments."

## Triggers (1)

Events this event fires:

- [Time Crystal Device Destroyed](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1302.md) (`STH_relics_flavour.1302`) - from option 1

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`)
- depth 1: [Time Crystal Experiments](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1314.md) (`STH_relics_flavour.1314`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
