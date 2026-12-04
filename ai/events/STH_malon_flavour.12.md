# STH_malon_flavour.12

- **Type:** Event
- **ID:** `STH_malon_flavour.12`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.12](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.12)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_malon_flavour_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Gain trait: **Actively Hauling Theta Radiation**
    - Gain trait: **Malon Waste Collector**
- **The fleet:**
  - **Set Timed Fleet Flag:**
    - Flag: Dumping Run Ship
    - `days = 600`
- Remember this as target *"dumping_run_ship"*

## Flags set by this event

`dumping_run_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
