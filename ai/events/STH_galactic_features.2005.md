# Mining Disaster

- **Type:** Event
- **ID:** `STH_galactic_features.2005`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.2005](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.2005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Mining Disaster (text key `STH_galactic_features.2005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_janusVI` ([image](https://www.stnewhorizons.org/pictures/janusVI.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The mining crew assigned to expand the subterranean complexes on \[From.GetName\] have disappeared in mysterious circumstances. While no evidence of sabotage has been detected, the remaining miners have begun to arm themselves when traversing the cave network.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_galactic_features.2005.a`

### Effects

- Moderate Crew Cost: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The source:**
    - Remove planet flag *"janus_mining_expansion"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
