# Samaritan Snare

- **Type:** Event
- **ID:** `STH_samaritan_snare_event.11`
- **Listed in:** [Events > STH_samaritan_snare_event](https://www.stnewhorizons.org/ai/events/groups/sth-samaritan-snare-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_samaritan_snare_event&selectedEvent=STH_samaritan_snare_event.11](https://www.stnewhorizons.org/events.html?namespace=STH_samaritan_snare_event&selectedEvent=STH_samaritan_snare_event.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_samaritan_snare_event` (faction: generic, category: anomaly, 12 events)
- **Title:** Samaritan Snare (text key `STH_samaritan_snare_event.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_samaritanSnare1` ([image](https://www.stnewhorizons.org/pictures/samaritanSnare1.webp))
- **Source file:** `STH_anomaly_samaritanSnare.txt`

## Description

The Pakled ship was mostly repaired through Captain \[leader.GetName\]'s efforts. It appears ready to move off, following their failure to hold their hostage.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"leader"*

## Options (3)

1. That's enough for today.
2. Demand minerals for the repair.
3. Demand research database.

## Option 1 of 3: That's enough for today.

Button text key: `STH_samaritan_snare_event.11.a`

### Effects

- **The owner:**
  - Medium Fixed Influence Reward: **yes**

## Option 2 of 3: Demand minerals for the repair.

Button text key: `STH_samaritan_snare_event.11.b`

### Effects

- **The owner:**
  - Medium Fixed Minerals Reward: **yes**

## Option 3 of 3: Demand research database.

Button text key: `STH_samaritan_snare_event.11.c`

### Effects

- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Physics Research

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.9.md) (`STH_samaritan_snare_event.9`) - via option 1 "That could have gone better."

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.1.md) (`STH_samaritan_snare_event.1`); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.1.md) (`STH_samaritan_snare_event.1`)
- depth 1: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.2.md) (`STH_samaritan_snare_event.2`)
- depth 2: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.3.md) (`STH_samaritan_snare_event.3`)
- depth 2: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.4.md) (`STH_samaritan_snare_event.4`)
- depth 2: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.5.md) (`STH_samaritan_snare_event.5`)
- depth 3: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.6.md) (`STH_samaritan_snare_event.6`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.10.md) (`STH_samaritan_snare_event.10`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.7.md) (`STH_samaritan_snare_event.7`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.8.md) (`STH_samaritan_snare_event.8`)
- depth 4: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.9.md) (`STH_samaritan_snare_event.9`)
- depth 5: [Samaritan Snare](https://www.stnewhorizons.org/ai/events/STH_samaritan_snare_event.11.md) (`STH_samaritan_snare_event.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
