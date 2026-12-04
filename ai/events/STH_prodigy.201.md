# STH_prodigy.201

- **Type:** Event
- **ID:** `STH_prodigy.201`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.201](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `root`
- **Source file:** `STH_prodigy_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"prodigy_situation_leader_rescued"* is set
- **Then do:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"legend_protostar"* is set
    - Assign leader: Target "prodigy hero leader"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
