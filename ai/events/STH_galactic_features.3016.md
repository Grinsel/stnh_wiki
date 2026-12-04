# STH_galactic_features.3016

- **Type:** Event
- **ID:** `STH_galactic_features.3016`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3016](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3016)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_features_events.txt`

## Trigger Conditions

The event can only fire if:

- The star system exists
- **The star system:**
  - Star flag *"amargosa_system"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - **Random System Planet:**
    - **Where:**
      - Is not a colony
    - Set Carrier Flag: Amargosa System Planet

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_building_research_station`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
