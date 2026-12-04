# STH_fix.166

- **Type:** Event
- **ID:** `STH_fix.166`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.166](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.166)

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
  - Remember this as target *"house_duras_redempion"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"durasLeader"* is set
    - Remember this as target *"durasLeader"*
    - **Target "house duras redempion":**
      - Assign leader: The previous scope
  - Apply opinion modifier *"opinion_ruled_by_a_rival"* towards Target "klingon empire"
  - Apply opinion modifier *"opinion_ruled_by_a_rival"* towards Target "klingon house gowron"
  - **Set Subject Of:**
    - Who: Event Target:Klingon Empire
    - Preset: Great House Disloyal

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
