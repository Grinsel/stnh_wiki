# STH_united_earth_story.9001

- **Type:** Event
- **ID:** `STH_united_earth_story.9001`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.9001](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.9001)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_united_earth_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Fleet flag *"xindi_probe_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Queue Actions:**
  - **Find Closest Planet:**
    - **Trigger:**
      - Id: STH United Earth Story.9001.Trigger.1
      - Has Carrier Flag: Sol Earth
    - **Found Planet:**
      - Orbit Planet: THIS

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
