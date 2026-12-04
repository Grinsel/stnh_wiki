# STH_expedition_situations.51

- **Type:** Event
- **ID:** `STH_expedition_situations.51`
- **Listed in:** [Events > STH_expedition_situations](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-situations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_situations&selectedEvent=STH_expedition_situations.51](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_situations&selectedEvent=STH_expedition_situations.51)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_expedition_situations` (faction: generic, category: misc, 6 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Has Situation Flag: Cancel Expedition
  - Has Situation Flag: Situation Expedition Lembatta Star Cluster Leader Exp Cooldown

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **For every owned leader:**
    - **Where:**
      - Leader flag *"expedition_lembatta_star_cluster_leader_1"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_2"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_3"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_4"* is set OR Leader flag *"expedition_lembatta_star_cluster_leader_5"* is set
    - +30 Add Experience
- **Set Timed Situation Flag:**
  - Flag: Situation Expedition Lembatta Star Cluster Leader Exp Cooldown
  - `days = 180`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
