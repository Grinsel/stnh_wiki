# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.31`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.31](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.31)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSwordOfKahless5` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless5.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Klingons were not made to scuttle along the sea bed like VeS GhotI!' the expedition Combat Engineer says over the comm link. The research facility was found in days of arrival, and while there are no signs of life an energy shield still protects the building, forming a bubble of breathable air Kellicams below the surface of the ocean.

The expedition is split on whether to continue the hunt for alternative access into the facility, or to blast the shielding away and risk damaging the data we seek.

In the third month a junior officer devises an alternative approach: using our own ship's Shields to create a shell around the facility, while bombarding the Hur'q shield with sustained by low energy disruptor fire.

A week later the Hur'q shield has collapsed and warriors begin to search the facility.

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

Button text key: `STH_klingon_story.31.a`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `sword_of_kahless_chain`

- **Title:** none in the data
- **Counters:** `sword_of_kahless_clues` (goal 5)
- **Picture:** `sth_GFX_evt_theSwordOfKahless11`
- **Source file:** `STH_klingon_event_chains.txt`
- **Other events referring to it (6):** [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1.md) (`STH_klingon_story.1`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.10.md) (`STH_klingon_story.10`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.21.md) (`STH_klingon_story.21`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.41.md) (`STH_klingon_story.41`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.51.md) (`STH_klingon_story.51`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
