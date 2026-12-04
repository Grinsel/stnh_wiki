# STH_borg_story.61

- **Type:** Event
- **ID:** `STH_borg_story.61`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.61](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.61)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"borg_invasion_ongoing"* is set OR Global flag *"borg_359_event"* is set
- **Any one of:**
  - Fleet flag *"borg_assimilation_fleet_1"* is set
  - **For any owned ship where:**
    - Ship flag *"borg_target_invasion_ship"* is set
- **FROM:**
  - **The owner:**
    - Is Borg Empire: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - **Carrier Event:**
    - Id: STH Borg Story.71
    - `days = 4`
    - +3
    - **Scopes:**
      - From: From
- Remember this as target *"borg_cube_in_orbit"*
- *Log: "Borg Cube Enters Orbit of \[From.GetName\]"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_enter_orbit`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
