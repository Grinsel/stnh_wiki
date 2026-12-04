# STH_fix.180

- **Type:** Event
- **ID:** `STH_fix.180`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.180](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.180)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"andromeda_war_primary"*
- ***Behind the scenes:***
  - **Every Playable Country:**
    - **Where:**
      - Country flag *"significant_power"* is set OR Country flag *"major_faction"* is set
      - Is at peace
    - Join War: Event Target:Andromeda War Primary

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
