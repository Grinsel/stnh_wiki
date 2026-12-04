# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.10`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.10](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.10)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSwordOfKahless3` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless3.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

The Hur'q evacuation documentation is extensive, listing the routes back to Hur'q space that each transport ship was to take, apparently by way of a wormhole. One item stands out: a cargo ship with a manifest labelled 'alien artefacts', its destination listed as a storage facility on an uninhabitable world far from here.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Add Event Chain Counter:**
    - Event Chain: Sword Of Kahless Chain
    - Counter: Clues found to the Sword's location.
    - `amount = 1`
- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Continue the expedition.

## Option 1 of 1: Continue the expedition.

Button text key: `STH_klingon_story.10.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `sword_of_kahless_chain`

- **Title:** none in the data
- **Counters:** `sword_of_kahless_clues` (goal 5)
- **Picture:** `sth_GFX_evt_theSwordOfKahless11`
- **Source file:** `STH_klingon_event_chains.txt`
- **Other events referring to it (6):** [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1.md) (`STH_klingon_story.1`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.21.md) (`STH_klingon_story.21`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.31.md) (`STH_klingon_story.31`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.41.md) (`STH_klingon_story.41`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.51.md) (`STH_klingon_story.51`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
