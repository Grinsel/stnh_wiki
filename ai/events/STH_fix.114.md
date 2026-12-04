# STH_fix.114

- **Type:** Event
- **ID:** `STH_fix.114`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.114](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.114)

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

- **Pick a random country:**
  - **Where:**
    - Is House Duras: **yes**
  - Remember this as target *"house_duras"*
- **Pick a random country:**
  - **Where:**
    - Is House Antaak: **yes**
  - Apply opinion modifier *"opinion_house_discommendation"* towards Target "house duras"
  - Apply opinion modifier *"opinion_large_house_dishonour"* towards Target "house duras"
  - Apply opinion modifier *"opinion_large_house_dishonour"* towards Target "house duras"
  - Apply opinion modifier *"opinion_house_disloyalty"* towards Target "house duras"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
