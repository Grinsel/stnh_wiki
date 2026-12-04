# A Voice Beyond the Red Lanes

- **Type:** Event
- **ID:** `STH_lembatta.321`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.321](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.321)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** A Voice Beyond the Red Lanes (text key `STH_lembatta.321.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

Two years into the patrol, the field office detects a narrow-band message carried through the red lanes. Its modulation resembles an Acheron emergency beacon, but the voice is neither human nor Renao. The transmission may be a navigational echo, a memorial left by another expedition, or a genuine attempt at contact.

## Options (3)

1. Analyse the signal geometry.
2. Add the message to the Acheron memorial.
3. Let our contact specialist answer the hail.

## Option 1 of 3: Analyse the signal geometry.

Button text key: `STH_lembatta.321.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Physics Research
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +75 Add Experience

## Option 2 of 3: Add the message to the Acheron memorial.

Button text key: `STH_lembatta.321.b`

### Effects

- **The owner:**
  - Small Scaling Unity Reward: **yes**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +75 Add Experience

## Option 3 of 3: Let our contact specialist answer the hail.

Button text key: `STH_lembatta.321.c`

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
