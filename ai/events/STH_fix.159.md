# STH_fix.159

- **Type:** Event
- **ID:** `STH_fix.159`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.159](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.159)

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

- Apply opinion modifier *"opinion_we_liberated"* towards Target "cardassian union"
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Apply modifier **"Demilitarisation Penalty"** for 3600 days
  - Apply opinion modifier *"opinion_genocidal_our_species"* towards Target "the dominion"
  - Apply opinion modifier *"opinion_aided_us_in_battle"* towards Target "quadrant invasion target"
  - Apply opinion modifier *"opinion_trust"* towards Target "quadrant invasion target"
  - Apply opinion modifier *"opinion_apocalypse_saviors"* towards Target "quadrant invasion target"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
