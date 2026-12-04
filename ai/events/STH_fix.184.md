# STH_fix.184

- **Type:** Event
- **ID:** `STH_fix.184`
- **Listed in:** [Events > STH_fix](groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.184](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.184)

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

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"mirrorlorca"* is set
  - +30 Set Age
- **For every country:**
  - **Where:**
    - Is AI-controlled
    - **None of the following:**
      - Country type is **Great House**
      - Has active modifier **AI Bonuses**
  - Apply modifier **"AI Bonuses"** for -1 days

---

[Events index](index.md) | [All areas](../index.md)
