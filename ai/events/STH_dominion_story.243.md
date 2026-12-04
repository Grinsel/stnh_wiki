# The Search

- **Type:** Event
- **ID:** `STH_dominion_story.243`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.243](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.243)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Search (text key `STH_dominion_story.243.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

This is \[research_gamma_rescue_leader\] reporting in, we have reached the last known location of the research team and are detecting signs of a struggle on the planet below. It looks like the Science team have escaped their captors.

We have managed to get them back to their vessel, however my tactical officer has detected warp signatures inbound, the scientists will not survive against the Jem'Hadar for long.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"research_gamma_rescue_leader"*

## Options (2)

1. Buy them time to escape.
2. Get out of here now!

## Option 1 of 2: Buy them time to escape.

Button text key: `STH_dominion_story.243.a`

### Effects

- **The fleet:**
  - Set fleet flag *"dominionTrapRescueFleet"*
- **The leader:**
  - +300 Add Experience
- **The owner:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"dominionTrapResearchFleet"* is set
    - Set Event Locked: **no**
    - **The leader:**
      - +200 Add Experience
    - Set Mia: Mia Return Home
- ***Behind the scenes:***
  - Set global flag *"jemhadar_ambush_ongoing"*
  - Create Dominion Attack Country: **yes**

### Flags set

`dominionTrapRescueFleet`, `jemhadar_ambush_ongoing`

## Option 2 of 2: Get out of here now!

Button text key: `STH_dominion_story.243.b`

### Effects

- **The owner:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"dominionTrapResearchFleet"* is set
    - Set Event Locked: **no**
    - Destroy Fleet: THIS
- **The fleet:**
  - Set Mia: Mia Return Home

## Flags set by this event

`dominionTrapRescueFleet`, `jemhadar_ambush_ongoing`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
