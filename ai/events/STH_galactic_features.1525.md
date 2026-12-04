# Rubicun Guardian

- **Type:** Event
- **ID:** `STH_galactic_features.1525`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1525](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1525)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Rubicun Guardian (text key `STH_galactic_features.1525.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `edo_god_room` ([image](https://www.stnewhorizons.org/pictures/edo_god_room.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

YOUR STRUCTURES ARE NOT PERMITTED HERE. YOU WERE TOLD TO NOT INTERFERE.

## Options (2)

1. Very well, we will remove the structures.
2. We have a right to build here.

## Option 1 of 2: Very well, we will remove the structures.

Button text key: `STH_galactic_features.1525.a`

### Effects

- **Response text:** THEN DO SO NOW.
- **The source:**
  - **Set Faction Hostility:**
    - **Target:** root
    - Become hostile towards no
    - Set Neutral: **yes**
    - Set Friendly: **no**
- **The source's source:**
  - **The star system:**
    - **Every Fleet In System:**
      - **Where:**
        - Ship class is **Starbase**
      - Delete Fleet: This

## Option 2 of 2: We have a right to build here.

Button text key: `STH_galactic_features.1525.b`

### Effects

- **Response text:** YOU WERE WARNED.
- **The source:**
  - **Set Faction Hostility:**
    - **Target:** root
    - Become hostile towards yes
    - Set Neutral: **no**
    - Set Friendly: **no**

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_features.1520`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1520.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_galactic_features.1520`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1520.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.1520`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1520.md)
- depth 1: [Rubicun Guardian](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1521.md) (`STH_galactic_features.1521`)
- depth 1: [Rubicun Guardian](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1525.md) (`STH_galactic_features.1525`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
