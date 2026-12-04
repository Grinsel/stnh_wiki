# The Acheron Watch

- **Type:** Event
- **ID:** `STH_lembatta.331`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.331](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.331)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Acheron Watch (text key `STH_lembatta.331.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

A pale corridor briefly forms beyond the last charted red lane. It closes before a ship can approach, leaving only distorted sensor images and equipment drifted from an earlier survey. The record is not enough to establish a route, but it may explain why Acheron navigators treated this region with such caution.

## Options (3)

1. Map the distorted sensor returns.
2. Secure the abandoned field equipment.
3. Let our adventurous specialist follow the unstable trail.

## Option 1 of 3: Map the distorted sensor returns.

Button text key: `STH_lembatta.331.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +75 Add Experience

## Option 2 of 3: Secure the abandoned field equipment.

Button text key: `STH_lembatta.331.b`

### Effects

- **The owner:**
  - Small Artifacts Reward: **yes**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +75 Add Experience

## Option 3 of 3: Let our adventurous specialist follow the unstable trail.

Button text key: `STH_lembatta.331.c`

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
