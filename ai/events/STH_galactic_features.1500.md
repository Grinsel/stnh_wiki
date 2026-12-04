# Rubicun Guardian

- **Type:** Event
- **ID:** `STH_galactic_features.1500`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1500](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Rubicun Guardian (text key `STH_galactic_features.1500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_edoGod` ([image](https://www.stnewhorizons.org/pictures/edoGod.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

On approaching the \[FromFrom.Solar_System.GetName\] system, sensors received intermittent readings in orbit of the third planet. Shortly after dropping out of warp, the readings surged and an enormous space station of indeterminate composition and design appeared as if from nowhere.

Attempts to communicate with the occupants of the station have been so far unsuccessful.

## Options (2)

1. Attempt again to communicate with the station.
2. Fire a warning shot.

## Option 1 of 2: Attempt again to communicate with the station.

Button text key: `STH_galactic_features.1500.a`

### Effects

- **Enable special project:**
  - Name: Rubicun Guardian
  - Owner: Root
  - Location: Fromfrom

## Option 2 of 2: Fire a warning shot.

Button text key: `STH_galactic_features.1500.b`

### Effects

- **The source:**
  - **Set Faction Hostility:**
    - **Target:** root
    - Become hostile towards yes
    - Set Neutral: **no**
    - Set Friendly: **no**

## Triggered By (1)

Events that fire this event:

- [`STH_onaction.1`](https://www.stnewhorizons.org/ai/events/STH_onaction.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_onaction.1`](https://www.stnewhorizons.org/ai/events/STH_onaction.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_onaction.1`](https://www.stnewhorizons.org/ai/events/STH_onaction.1.md)
- depth 1: [Rubicun Guardian](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1500.md) (`STH_galactic_features.1500`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
