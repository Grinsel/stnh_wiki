# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.51`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.51](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.51)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSwordOfKahless7` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless7.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Seven crew members of the \[Root.GetFleetName\] died attempting to locate the vault on \[From.From.GetName\], crushed and incinerated as their environmental suits failed under the pressure and heat. \[Root.GetLeaderName\], leading the last leg of the expedition from the front, was unperturbed.

After months of exploring the cave networks across \[From.From.GetName\]'s southern highlands, at last a faint energy signature has been discovered. Beaming to the location \[Root.GetLeaderName\] is presented with a Hur'q forcefield barring the way to the airlock of the storage vault.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Add Event Chain Counter:**
    - Event Chain: Sword Of Kahless Chain
    - Counter: Clues found to the Sword's location.
    - `amount = 1`

## Options (1)

1. \[rebelCountry1.GetName\] baktag!

## Option 1 of 1: \[rebelCountry1.GetName\] baktag!

Button text key: `STH_klingon_story.51.a`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `sword_of_kahless_chain`

- **Title:** none in the data
- **Counters:** `sword_of_kahless_clues` (goal 5)
- **Picture:** `sth_GFX_evt_theSwordOfKahless11`
- **Source file:** `STH_klingon_event_chains.txt`
- **Other events referring to it (6):** [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1.md) (`STH_klingon_story.1`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.10.md) (`STH_klingon_story.10`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.21.md) (`STH_klingon_story.21`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.31.md) (`STH_klingon_story.31`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.41.md) (`STH_klingon_story.41`), [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
