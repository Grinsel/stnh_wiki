# STH_fix.174

- **Type:** Event
- **ID:** `STH_fix.174`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.174](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.174)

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

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Sol Mars
  - Sth Add Sol Mars Landmarks: **yes**
  - Sth Add Sol Mars Verteron Array: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Sol Earth Luna
  - Build: **Administration Complex**
  - Sth Add Sol Luna Landmarks: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Sol Earth
  - Add deposit: **Paris**
  - Add deposit: **Burgundy Vineyards**
  - Add deposit: **Millennium Gate**
  - Add deposit: **San Francisco**
  - Add deposit: **Ural Mountains**
  - Add deposit: **Yosemite**
  - Add deposit: **Mojave**
  - Add deposit: **Cambridge**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
