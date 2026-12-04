# STH_fix.87

- **Type:** Event
- **ID:** `STH_fix.87`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.87](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.87)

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

- **Create a new fleet:**
  - **Settings:**
    - Spawn Debris: **no**
    - Is Boss: **no**
  - **Name:**
    - Key: $1$ Shipyard
    - Variable String: \\\[TempGreatHouse.GetName\]
  - **Effect:**
    - Transfer ownership to: The root scope
    - Set fleet flag *"great_house_shipyard"*
    - **Create a new ship:**
      - Name: Shipyard
      - Random Existing Design: Great House Starbase
      - Graphical Culture: Klingon
      - Prefix: **no**
    - **Set Location:**
      - **Target:** root.capital_scope
      - +25 Distance
      - +100 Angle

## Flags set by this event

`great_house_shipyard`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
