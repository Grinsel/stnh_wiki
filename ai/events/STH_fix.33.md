# STH_fix.33

- **Type:** Event
- **ID:** `STH_fix.33`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.33](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.33)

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
      - Has Carrier Flag: Has Klingon Science
  - Remember this as target *"klingon_science_planet"*
- **Create a new fleet:**
  - Name: Klingon Science Service
  - **Settings:**
    - Spawn Debris: **no**
  - **Effect:**
    - Transfer ownership to: Target "klingon science country"
    - **Create a new ship:**
      - Name:
      - Design: NAME KDF Science Station
    - **Set Location:**
      - **Target:** event_target:klingon_science_planet
      - +15 Distance
    - Remember this as target *"klingon_science_station"*
    - Set fleet flag *"klingon_science_station"*
    - **Target "klingon science country":**
      - Set Custom Capital Location: Event Target:Klingon Science Station

## Flags set by this event

`klingon_science_station`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
