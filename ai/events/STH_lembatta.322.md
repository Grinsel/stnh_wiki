# The Quarantine Margin

- **Type:** Event
- **ID:** `STH_lembatta.322`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.322](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.322)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Quarantine Margin (text key `STH_lembatta.322.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The patrol identifies a forgotten service habitat at the edge of Havenfall's exclusion zone. Its systems hold sealed medical samples and an incomplete account of the Acheron evacuation. The Accord can learn from the site, but only if its containment discipline remains intact.

## Options (3)

1. Study the quarantine margin from a safe distance.
2. Preserve the sealed samples for the Accord archive.
3. Send our resilient specialist through the outer veil.

## Option 1 of 3: Study the quarantine margin from a safe distance.

Button text key: `STH_lembatta.322.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Society Research
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +75 Add Experience

## Option 2 of 3: Preserve the sealed samples for the Accord archive.

Button text key: `STH_lembatta.322.b`

### Effects

- **The owner:**
  - Small Artifacts Reward: **yes**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +75 Add Experience

## Option 3 of 3: Send our resilient specialist through the outer veil.

Button text key: `STH_lembatta.322.c`

### Shows if

The option is only shown if:

- **The owner:**
  - **For any owned leader where:**
    - Leader flag *"lembatta_accord_patrol_leader"* is set
    - Has trait **Resilient**

### Effects

- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Society Research
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +150 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
