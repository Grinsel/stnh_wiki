# The Quiet Boundary

- **Type:** Event
- **ID:** `STH_typhon_cluster.5`
- **Listed in:** [Events > STH_typhon_cluster](https://www.stnewhorizons.org/ai/events/groups/sth-typhon-cluster.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_typhon_cluster&selectedEvent=STH_typhon_cluster.5](https://www.stnewhorizons.org/events.html?namespace=STH_typhon_cluster&selectedEvent=STH_typhon_cluster.5)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_typhon_cluster` (faction: generic, category: misc, 7 events)
- **Title:** The Quiet Boundary (text key `STH_typhon_cluster.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_typhon_expanse_cluster_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

At the Expanse's edge, the crew identifies a narrow region of stable space. It is not a route for colonists or warships, but it provides a rare record of how a hostile stellar boundary can be observed without entering it.

## Description variant 2 of 3

At the Expanse's edge, the crew identifies a narrow region of stable space. It is not a route for colonists or warships, but it offers a rare opportunity to map how a hostile frontier can be observed without announcing the observer's presence.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"romulan_star_empire"* is set

## Description variant 3 of 3

At the Expanse's edge, the crew identifies a narrow region of stable space. It is not a route for colonists or warships, but it provides a useful model for maintaining structure inside a naturally hostile stellar environment.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"tholian_assembly"* is set

## Options (2)

1. Map the unstable boundary.
2. Preserve the survey as a strategic record.

## Option 1 of 2: Map the unstable boundary.

Button text key: `STH_typhon_cluster.5.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"typhon_expanse_survey_leader"* is set
    - +75 Add Experience

## Option 2 of 2: Preserve the survey as a strategic record.

Button text key: `STH_typhon_cluster.5.b`

### Effects

- **The owner:**
  - Small Scaling Unity Reward: **yes**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"typhon_expanse_survey_leader"* is set
    - +75 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
