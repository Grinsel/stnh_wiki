# Devil in the Dark

- **Type:** Event
- **ID:** `STH_galactic_features.2010`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.2010](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.2010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Devil in the Dark (text key `STH_galactic_features.2010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_janusVI` ([image](https://www.stnewhorizons.org/pictures/janusVI.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The science team sent to investigate the apparently hostile creatures on \[From.GetName\] have failed to report in as expected. Local security forces believe that all involved have fallen victim to the rock-like creatures, and in light of the hostile action have recommended an armed response to the threat.

## Options (3)

1. Send another science team to investigate.
2. Send a tactical team to hunt the creatures.
3. Pause the expansion.

## Option 1 of 3: Send another science team to investigate.

Button text key: `STH_galactic_features.2010.a`

### Effects

- Moderate Crew Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_galactic_features.2010](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2010.md) after 30 days
    - **20:**
      - Trigger event [STH_galactic_features.2011](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2011.md) after 30 days

### Triggers events

- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2010.md) (`STH_galactic_features.2010`)
- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2011.md) (`STH_galactic_features.2011`)

## Option 2 of 3: Send a tactical team to hunt the creatures.

Button text key: `STH_galactic_features.2010.b`

### Effects

- Moderate Crew Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_galactic_features.2020](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2020.md) after 30 days
    - **10:**
      - Trigger event [STH_galactic_features.2021](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2021.md) after 30 days

### Triggers events

- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2020.md) (`STH_galactic_features.2020`)
- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2021.md) (`STH_galactic_features.2021`)

## Option 3 of 3: Pause the expansion.

Button text key: `STH_galactic_features.2010.c`

### Effects

- Moderate Crew Cost: **yes**
- ***Behind the scenes:***
  - **The source:**
    - Remove planet flag *"janus_mining_expansion"*

## Triggered By (2)

Events that fire this event:

- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2006.md) (`STH_galactic_features.2006`) - via option 1 "Send a science team to investigate."
- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2010.md) (`STH_galactic_features.2010`) - via option 1 "Send another science team to investigate."

## Triggers (4)

Events this event fires:

- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2010.md) (`STH_galactic_features.2010`) - from option 1
- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2011.md) (`STH_galactic_features.2011`) - from option 1
- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2020.md) (`STH_galactic_features.2020`) - from option 2
- [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2021.md) (`STH_galactic_features.2021`) - from option 2

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2006.md) (`STH_galactic_features.2006`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2006.md) (`STH_galactic_features.2006`)
- depth 1: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2010.md) (`STH_galactic_features.2010`) <- **this event**
- depth 1: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2011.md) (`STH_galactic_features.2011`)
- depth 1: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2020.md) (`STH_galactic_features.2020`)
- depth 1: [Devil in the Dark](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2021.md) (`STH_galactic_features.2021`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
