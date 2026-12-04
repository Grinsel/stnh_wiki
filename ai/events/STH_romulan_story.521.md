# Relics of the Sundering

- **Type:** Event
- **ID:** `STH_romulan_story.521`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.521](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.521)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** Relics of the Sundering (text key `STH_romulan_story.521.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_relicsOfTheSundering1` ([image](https://www.stnewhorizons.org/pictures/relicsOfTheSundering1.webp))
- **Source file:** `STH_romulan_story_events.txt`

## Description

After several months of extensive sensor analysis, it has been confirmed that the majority of the colonists aboard the Bloodwing were killed centuries prior though just hours ago in the ship's frame of reference.

A small number of the command crew were able to survive the initial gravitational stresses with the aid of primitive gel-suites used to cushion against acceleration.

Establishing a tractor beam around the vessel, it is slowly pulled free of the black hole's gravity well until a transporter lock can be established on the survivors.

Disoriented and confused, the crew - including the Bloodwing's legendary captain - must now come to terms with the passage of time and their place in history.

The Bloodwing itself has been made available to the Imperial Museum in order to inspire and remind the \[Root.GetSpeciesName\] people of the sacrifices their ancestors made.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"198"* is set
    - `_eridani = true`
  - **Random System Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Ancient Romulan Colony Ship Bloodwing
    - Destroy Ambient Object: This

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_romulan_story.521.a`

### Effects

- ***Behind the scenes:***
  - Set variable *"ancient_romulan_colony_ship_recovered"* = 1
  - **Add Event Chain Counter:**
    - Event Chain: Relics Of The Sundering Chain
    - Counter: Colony Ships Recovered
    - `amount = 1`
- **Create a new leader:**
  - Name:
  - Class: Official
  - Species: Root.Species
  - +4 Skill
  - **Traits:**
    - Trait: Child of the Sundering
    - Trait: Retired Fleet Officer
- **The newly created leader:**
  - Change Leader Portrait: Vulcan
- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 3`
  - `min = 50`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `relics_of_the_sundering_chain`

- **Title:** none in the data
- **Counters:** `relics_of_the_sundering_chain_ships` (goal )
- **Picture:** `sth_GFX_evt_MirrorUniverse1`
- **Source file:** `STH_romulan_event_chains.txt`
- **Other events referring to it (16):** [The Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.500.md) (`STH_romulan_story.500`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.510.md) (`STH_romulan_story.510`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.511.md) (`STH_romulan_story.511`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.512.md) (`STH_romulan_story.512`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.520.md) (`STH_romulan_story.520`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.522.md) (`STH_romulan_story.522`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.530.md) (`STH_romulan_story.530`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.531.md) (`STH_romulan_story.531`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.532.md) (`STH_romulan_story.532`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.540.md) (`STH_romulan_story.540`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.541.md) (`STH_romulan_story.541`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.542.md) (`STH_romulan_story.542`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.550.md) (`STH_romulan_story.550`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.551.md) (`STH_romulan_story.551`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.552.md) (`STH_romulan_story.552`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.600.md) (`STH_romulan_story.600`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
