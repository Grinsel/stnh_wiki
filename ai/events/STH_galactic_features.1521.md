# Rubicun Guardian

- **Type:** Event
- **ID:** `STH_galactic_features.1521`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1521](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1521)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Rubicun Guardian (text key `STH_galactic_features.1521.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_edoGod` ([image](https://www.stnewhorizons.org/pictures/edoGod.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

As the outpost in the \[FromFrom.Solar_System.GetName\] system is constructed, the enormous space station guardian orbiting the third planet increases its power output exponentially.

Without a means of communication it's impossible to know why it has done so, but the captain of the \[FromFromFrom.GetFleetName\] believes it may be a direct response to the placement of the outpost.

## Options (2)

1. What does it mean?
2. Perhaps removing the outpost would be wise.

## Option 1 of 2: What does it mean?

Button text key: `STH_galactic_features.1521.a`

### Effects

- **The source:**
  - **Set Faction Hostility:**
    - **Target:** root
    - Become hostile towards yes
    - Set Neutral: **no**
    - Set Friendly: **no**

## Option 2 of 2: Perhaps removing the outpost would be wise.

Button text key: `STH_galactic_features.1521.b`

### Effects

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

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_features.1520`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1520.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_galactic_features.1520`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1520.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.1520`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1520.md)
- depth 1: [Rubicun Guardian](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1521.md) (`STH_galactic_features.1521`) <- **this event**
- depth 1: [Rubicun Guardian](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1525.md) (`STH_galactic_features.1525`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
