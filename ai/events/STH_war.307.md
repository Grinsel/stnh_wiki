# STH_war.307

- **Type:** Event
- **ID:** `STH_war.307`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.307](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.307)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set
- Is at peace
- Is AI-controlled
- Is independent
- Target "war target root" exists
- **Has Casus Belli:**
  - **Target:** event_target:war_target_root
  - Type: Cb Borg Assimilation
- Relative power: \[{"who":"event_target:war_target_root"},{"category":"fleet"},{"value":{"\>=":"equivalent"}}\]
- **Can Declare War:**
  - **Target:** event_target:war_target_root
  - Attacker War Goal: Wg Borg Assimilation

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Declare War:**
  - **Target:** event_target:war_target_root
  - Attacker War Goal: Wg Borg Assimilation

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
