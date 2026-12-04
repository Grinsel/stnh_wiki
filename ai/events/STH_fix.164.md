# STH_fix.164

- **Type:** Event
- **ID:** `STH_fix.164`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.164](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.164)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **If the following is true:**
    - Is Rival: Event Target:United Federation Of Planets
  - **Then do:**
    - End Rivalry: Event Target:United Federation Of Planets
  - **Set Closed Borders:**
    - Who: Event Target:United Federation Of Planets
    - Status: **no**
    - +600 Forced
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Fleet flag *"hero_ship"* is set
  - Set Location: Event Target:Rura Penthe Location

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
