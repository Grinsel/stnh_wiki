# STH_nemesis.103

- **Type:** Event
- **ID:** `STH_nemesis.103`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.103](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_nemesis_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"nemesis_battle_flag"* is set
- The source's source exists
- **The source's source:**
  - Fleet flag *"nemesis_fleet"* is set
  - **The leader:**
    - Leader flag *"nemesis_leader"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"nemesis_leader_dead"*

## Flags set by this event

`nemesis_leader_dead`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
