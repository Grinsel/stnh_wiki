# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.41`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.41](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.41)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSwordOfKahless6` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless6.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

The sands have eroded most of the city outskirts, but the inner kellicam radius appears to have survived the elements by virtue of an electrostatic barrier. How the power source for the barrier has survived so long is a mystery, but it provides the expedition force an opportunity to hunt for more clues to the location of the sword.

It looks as if the city was abandoned in a hurry, with vehicles and refuse strewn through the streets. Several civilian datapads can be found, all unlocked but only displaying a single message - the evacuation order. We will need time to study this.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Add Event Chain Counter:**
    - Event Chain: Sword Of Kahless Chain
    - Counter: Clues found to the Sword's location.
    - `amount = 1`

## Options (1)

1. yaj'a'

## Option 1 of 1: yaj'a'

Button text key: `STH_klingon_story.41.a`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `sword_of_kahless_chain`

- **Title:** none in the data
- **Counters:** `sword_of_kahless_clues` (goal 5)
- **Picture:** `sth_GFX_evt_theSwordOfKahless11`
- **Source file:** `STH_klingon_event_chains.txt`
- **Other events referring to it (6):** [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1.md) (`STH_klingon_story.1`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.10.md) (`STH_klingon_story.10`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.21.md) (`STH_klingon_story.21`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.31.md) (`STH_klingon_story.31`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.51.md) (`STH_klingon_story.51`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
