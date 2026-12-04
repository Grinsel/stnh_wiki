# The Quiet Cartographer

- **Type:** Event
- **ID:** `STH_lembatta.327`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.327](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.327)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Quiet Cartographer (text key `STH_lembatta.327.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The patrol traces an old automated beacon to a quiet moon outside the red lanes. It contains a star chart annotated by an unknown traveller who passed through Lembatta long before the Acheron Survey. The entries are mostly names, but several describe routes that no modern chart recognises.

## Options (3)

1. Record the names in the Accord memorial.
2. Recover the cartographer's instruments.
3. Ask our contact specialist to interpret the memorial.

## Option 1 of 3: Record the names in the Accord memorial.

Button text key: `STH_lembatta.327.a`

### Effects

- **The owner:**
  - Small Scaling Unity Reward: **yes**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +75 Add Experience

## Option 2 of 3: Recover the cartographer's instruments.

Button text key: `STH_lembatta.327.b`

### Effects

- **The owner:**
  - Small Artifacts Reward: **yes**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +75 Add Experience

## Option 3 of 3: Ask our contact specialist to interpret the memorial.

Button text key: `STH_lembatta.327.c`

### Shows if

The option is only shown if:

- **The owner:**
  - **For any owned leader where:**
    - Leader flag *"lembatta_accord_patrol_leader"* is set
    - Has trait **First Contact Specialist**

### Effects

- **The owner:**
  - Medium Scaling Unity Reward: **yes**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +150 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
