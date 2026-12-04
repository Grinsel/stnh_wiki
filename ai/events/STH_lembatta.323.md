# Horizon Cartography

- **Type:** Event
- **ID:** `STH_lembatta.323`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.323](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.323)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** Horizon Cartography (text key `STH_lembatta.323.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

Near the end of the watch, the patrol locates an intermittent corridor beyond the Veil Relay. It is not stable enough to support a colonisation route, but it carries a detailed record of how the Acheron Survey navigated the cluster when every familiar chart had failed.

## Options (3)

1. Map the subspace shear.
2. Secure the recovered field equipment.
3. Follow the untested corridor.

## Option 1 of 3: Map the subspace shear.

Button text key: `STH_lembatta.323.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +75 Add Experience

## Option 2 of 3: Secure the recovered field equipment.

Button text key: `STH_lembatta.323.b`

### Effects

- **The owner:**
  - Small Artifacts Reward: **yes**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +75 Add Experience

## Option 3 of 3: Follow the untested corridor.

Button text key: `STH_lembatta.323.c`

### Shows if

The option is only shown if:

- **The owner:**
  - **For any owned leader where:**
    - Leader flag *"lembatta_accord_patrol_leader"* is set
    - Has trait **Adventurous Spirit**

### Effects

- **The owner:**
  - Medium Artifacts Reward: **yes**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +150 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
