# STH_fix.99

- **Type:** Event
- **ID:** `STH_fix.99`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.99](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.99)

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
    - Country flag *"klingon_empire"* is set
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a large dishonour
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a medium dishonour
    - **Remove Opinion Modifier:**
      - Who: Event Target:Klingon Empire
      - Modifier: Suffered a small dishonour
    - Apply opinion modifier *"opinion_med_house_honour"* towards Target "klingon empire"
  - **Every Agreement:**
    - **Where:**
      - Agreement Preset: Great House OR Agreement Preset: Great House Disloyal
    - +100 Add Loyalty

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
