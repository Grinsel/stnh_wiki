# STH_fix.178

- **Type:** Event
- **ID:** `STH_fix.178`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.178](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.178)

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

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remember this as target *"deep_space_station_nine_location"*
- **Create a new fleet:**
  - Name: Deep Space Nine
  - **Settings:**
    - Spawn Debris: **yes**
    - Uses Naval Capacity: **yes**
  - **Effect:**
    - Transfer ownership to: Target "united federation of planets"
    - **Create a new ship:**
      - Name: Deep Space Nine
      - Random Existing Design: Nor-Class Station
      - Graphical Culture: In Federation
      - Prefix: **yes**
      - **Effect:**
        - +0.005 Set Disable At Health
        - Set ship flag *"deep_space_nine"*
        - Apply modifier **"Deep Space Nine"** for -1 days
    - **Set Location:**
      - **Target:** event_target:deep_space_station_nine_location.star
      - +260 Angle
      - -150 Distance
    - Set fleet flag *"deep_space_nine_fleet"*

## Flags set by this event

`deep_space_nine`, `deep_space_nine_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
