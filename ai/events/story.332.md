# Mining Drone Base Destroyed

- **Type:** Event
- **ID:** `story.332`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.332](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.332)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Mining Drone Base Destroyed (text key `story.332.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `story_events.txt`

## Description

We have destroyed the Mining Drone base, and managed to recover most of its stores of processed minerals and precious alloys.

## Trigger Conditions

The event can only fire if:

- Target "drone country" exists
- **The source:**
  - Is the same as Target "drone country"
- **The source (3rd level):**
  - Fleet flag *"ore_grinder"* is set

## Options (1)

1. Untold riches.

## Option 1 of 1: Untold riches.

Button text key: `story.332.a`

### Effects

- Colossal Fixed Minerals Reward: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
