# STH_fix.45

- **Type:** Event
- **ID:** `STH_fix.45`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.45](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.45)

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

- **For every country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Set Ai Personality: Honorbound Warriors
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Set Ai Personality: Secretive Imperials

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
