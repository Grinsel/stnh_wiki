# The Silent Constellation

- **Type:** Event
- **ID:** `STH_lembatta.180`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.180](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.180)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Silent Constellation (text key `STH_lembatta.180.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

A sealed Acheron chart room has emerged from the Veil's interference. Its navigators spent months mapping safe corridors through shifting red-giant tides. Their equations could improve our own survey methods, while the surviving relay hardware remains a valuable prize.

## Options (2)

1. Translate the navigation equations.
2. Salvage the relay's stabilizer assemblies.

## Option 1 of 2: Translate the navigation equations.

Button text key: `STH_lembatta.180.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research
  - Set country flag *"lembatta_veil_navigation_decoded"*

### Flags set

`lembatta_veil_navigation_decoded`

## Option 2 of 2: Salvage the relay's stabilizer assemblies.

Button text key: `STH_lembatta.180.b`

### Effects

- **The owner:**
  - Small Scaling Alloys Reward: **yes**
  - Set country flag *"lembatta_veil_navigation_salvaged"*

### Flags set

`lembatta_veil_navigation_salvaged`

## Flags set by this event

`lembatta_veil_navigation_decoded`, `lembatta_veil_navigation_salvaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
