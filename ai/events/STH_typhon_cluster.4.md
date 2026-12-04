# A Deliberate Wake

- **Type:** Event
- **ID:** `STH_typhon_cluster.4`
- **Listed in:** [Events > STH_typhon_cluster](https://www.stnewhorizons.org/ai/events/groups/sth-typhon-cluster.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_typhon_cluster&selectedEvent=STH_typhon_cluster.4](https://www.stnewhorizons.org/events.html?namespace=STH_typhon_cluster&selectedEvent=STH_typhon_cluster.4)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_typhon_cluster` (faction: generic, category: misc, 7 events)
- **Title:** A Deliberate Wake (text key `STH_typhon_cluster.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_typhon_expanse_cluster_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The survey finds an old gravimetric wake that appears to have been shaped, not formed naturally. Its geometry is incomplete, but the surviving distortion offers a rare opportunity to study how a hostile frontier was once navigated.

## Description variant 2 of 3

The survey finds an old gravimetric wake that appears to have been shaped, not formed naturally. Romulan analysts note that its geometry conceals as much as it reveals, inviting a careful study of the techniques used to mask its origin.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"romulan_star_empire"* is set

## Description variant 3 of 3

The survey finds an old gravimetric wake that appears to have been shaped, not formed naturally. Tholian analysts recognise an elegant lattice-like regularity in the distortion and propose recovering the surviving fragments for structural analysis.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"tholian_assembly"* is set

## Options (2)

1. Analyse the gravimetric wake.
2. Preserve the recovered fragments.

## Option 1 of 2: Analyse the gravimetric wake.

Button text key: `STH_typhon_cluster.4.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Physics Research
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"typhon_expanse_survey_leader"* is set
    - +75 Add Experience

## Option 2 of 2: Preserve the recovered fragments.

Button text key: `STH_typhon_cluster.4.b`

### Effects

- **The owner:**
  - Small Artifacts Reward: **yes**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"typhon_expanse_survey_leader"* is set
    - +75 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
