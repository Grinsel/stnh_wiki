# Relics of the Sundering

- **Type:** Event
- **ID:** `STH_romulan_story.512`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.512](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.512)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** Relics of the Sundering (text key `STH_romulan_story.512.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_relicsOfTheSundering1` ([image](https://www.stnewhorizons.org/pictures/relicsOfTheSundering1.webp))
- **Source file:** `STH_romulan_story_events.txt`

## Description

After several months of extensive sensor analysis, it has been confirmed that the majority of the colonists aboard the Blacklight have indeed survived.

Establishing a tractor beam around the vessel, it is slowly pulled free of the black hole's gravity well until transporter locks can be established on the survivors.

Disoriented and confused, the colonists must now come to terms with the passage of time and their place in history.

The Blacklight itself has been made available to the Imperial Museum in order to inspire and remind the \[Root.GetSpeciesName\] people of the sacrifices their ancestors made.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"198"* is set
    - `_eridani = true`
  - **Random System Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Ancient Romulan Colony Ship Blacklight
    - Destroy Ambient Object: This

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_romulan_story.512.a`

### Effects

- ***Behind the scenes:***
  - Set global flag *"ancient_romulan_colonists_recovered"*
  - Set variable *"ancient_romulan_colony_ship_recovered"* = 1
  - **Add Event Chain Counter:**
    - Event Chain: Relics Of The Sundering Chain
    - Counter: Colony Ships Recovered
    - `amount = 1`
- Apply modifier **"Ancient Romulan Colonists Recovered"** for 720 days
- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 6`
  - `min = 100`

### Flags set

`ancient_romulan_colonists_recovered`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `relics_of_the_sundering_chain`

- **Title:** none in the data
- **Counters:** `relics_of_the_sundering_chain_ships` (goal )
- **Picture:** `sth_GFX_evt_MirrorUniverse1`
- **Source file:** `STH_romulan_event_chains.txt`
- **Other events referring to it (16):** [The Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.500.md) (`STH_romulan_story.500`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.510.md) (`STH_romulan_story.510`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.511.md) (`STH_romulan_story.511`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.520.md) (`STH_romulan_story.520`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.521.md) (`STH_romulan_story.521`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.522.md) (`STH_romulan_story.522`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.530.md) (`STH_romulan_story.530`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.531.md) (`STH_romulan_story.531`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.532.md) (`STH_romulan_story.532`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.540.md) (`STH_romulan_story.540`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.541.md) (`STH_romulan_story.541`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.542.md) (`STH_romulan_story.542`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.550.md) (`STH_romulan_story.550`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.551.md) (`STH_romulan_story.551`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.552.md) (`STH_romulan_story.552`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.600.md) (`STH_romulan_story.600`)

## Flags set by this event

`ancient_romulan_colonists_recovered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
