# Transwarp Corridor

- **Type:** Event
- **ID:** `STH_borg_crisis.8`
- **Listed in:** [Events > STH_borg_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-borg-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.8](https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_crisis` (faction: borg, category: crisis, 14 events)
- **Title:** Transwarp Corridor (text key `STH_borg_crisis.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_borg_crisis.txt`

## Description

Exploration of this transwarp corridor branch has delivered the probes of the \[Root.GetName\] to the far reaches of known space, near the border with the Delta Quadrant.

The data gathered by the probes on the travel through the transwarp network, and upon arrival on the border of the Delta Quadrant has provided substantial research data.

The probes stopped transmitting shortly after arrival, which is believed to be a fault...

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_borg_crisis.8.a`

### Effects

- **Randomly choose one of:**
  - **1:**
    - **Medium Scaling Research Reward:**
      - Research Type: Physics Research
  - **1:**
    - **Medium Scaling Research Reward:**
      - Research Type: Society Research
  - **1:**
    - **Medium Scaling Research Reward:**
      - Research Type: Engineering Research

## Triggered By (1)

Events that fire this event:

- [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`) - via option 1 "Send a small exploratory fleet.", option 2 "Send a large exploratory fleet."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Transwarp Anomaly](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.1.md) (`STH_borg_crisis.1`)
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.2.md) (`STH_borg_crisis.2`)
- depth 1: [Transwarp Corridor Discovered](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.3.md) (`STH_borg_crisis.3`)
- depth 1: [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.7.md) (`STH_borg_crisis.7`)
- depth 2: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.4.md) (`STH_borg_crisis.4`)
- depth 2: [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.5.md) (`STH_borg_crisis.5`)
- depth 3: [Borg Invasion](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.6.md) (`STH_borg_crisis.6`)
- depth 3: [Transwarp Corridor](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.8.md) (`STH_borg_crisis.8`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
