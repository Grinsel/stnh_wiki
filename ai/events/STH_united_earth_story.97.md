# STH_united_earth_story.97

- **Type:** Event
- **ID:** `STH_united_earth_story.97`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.97](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.97)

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

- Global flag *"xindi_crisis_global"* is set
- Fleet flag *"xindi_probe_fleet"* is set
- **FROM:**
  - Has Carrier Flag: Sol Earth

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - **Carrier Event:**
    - Id: STH United Earth Story.12
    - `days = 1`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_enter_orbit`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
