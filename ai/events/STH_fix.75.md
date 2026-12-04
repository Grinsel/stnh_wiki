# STH_fix.75

- **Type:** Event
- **ID:** `STH_fix.75`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.75](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.75)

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
    - Country flag *"united_federation_of_planets"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"travis_mayweather"* is set
    - Change Leader Portrait: Travis Mayweather
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"tripTucker"* is set
    - Change Leader Portrait: Trip Tucker III (Old)
    - Gain trait: **Fleet Admiral**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"malcolmReed"* is set
    - Change Leader Portrait: Malcolm Reed (Old)
    - Gain trait: **Fleet Admiral**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"tpol"* is set
    - Gain trait: **Rear Admiral**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
