# STH_war.2001

- **Type:** Event
- **ID:** `STH_war.2001`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2001](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Is at war with The root scope
  - Remember this as target *"WarEnemyCountry"*
- **Every System Within Border:**
  - **Where:**
    - Is owned by Target "WarEnemyCountry"
  - **The root scope -> The owner:**
    - Set Visited: Prev

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
