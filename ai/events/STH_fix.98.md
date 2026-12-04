# STH_fix.98

- **Type:** Event
- **ID:** `STH_fix.98`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.98](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.98)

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
  - Refresh Subject Count Loyalty Penalty: **yes**
  - Refresh Subject Count Bonus: **yes**
  - **Every Agreement:**
    - **Where:**
      - Agreement Preset: Great House
    - **Set Agreement Preset:**
      - Preset: Great House
      - Apply Terms: **yes**
  - **Every Agreement:**
    - **Where:**
      - Agreement Preset: Great House Disloyal
    - **Set Agreement Preset:**
      - Preset: Great House Disloyal
      - Apply Terms: **yes**
  - **Every Subject:**
    - **Where:**
      - Is Great House Country: **yes**
    - End Rivalry: Overlord
    - **Every Envoy:**
      - **Where:**
        - **Has Envoy Task:**
          - Task: Harm Relations
      - **Kill leader:**
        - Show Notification: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
