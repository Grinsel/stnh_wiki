# The Jem'Hadar

- **Type:** Event
- **ID:** `STH_dominion_story.406`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.406](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.406)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Jem'Hadar (text key `STH_dominion_story.406.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominionWar1` ([image](https://www.stnewhorizons.org/pictures/dominionWar1.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

As the science team makes the jump to warp, the Jem'Hadar focus their attention on \[gamma_quadrant_rescue_ship.GeName\] with multiple direct hits to the ship's right nacelle, which takes serious damage. The Chief Engineer reports that \[gamma_quadrant_rescue_ship.GetName\] will be unable to escape to warp until they can bring the nacelle back on time.

We must hold out against these Jem'Hadar ships.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Situation:**
  - **Where:**
    - Is Situation Type: The Gamma Quadrant.
  - Set Situation Locked: **no**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remember this as target *"location_planet_bajor"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Gamma Quadrant Survey Planet
  - Remember this as target *"gamma_quadrant_survey_planet"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"gamma_quadrant_rescue_ship"* is set
  - Remember this as target *"gamma_quadrant_rescue_ship"*
  - Apply modifier **"Disabled Warp"** for 100 days
  - Apply modifier **"Rescue Ship"** for 360 days

## Options (1)

1. Battle stations.

## Option 1 of 1: Battle stations.

Button text key: `STH_dominion_story.406.a`

### Effects

- Set global flag *"gamma_quadrant_survey_started"*
- **Create a new country:**
  - Name: Jem'Hadar Ambush
  - Type: Enclave
  - Auto Delete: **no**
  - Species: Event Target:JemHadarSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Dominion.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - customcolor1793
      - customcolor1793
      - null
      - null
  - **Ethos:**
    - Ethic: Militarist
  - **Effect:**
    - Set country flag *"sth_event_country"*
    - Set country flag *"jem_hadar_ambush_country"*
    - Remember this globally as target *"jem_hadar_ambush_country"*
    - **Set Faction Hostility:**
      - Become hostile towards yes
    - Establish Communications No Message: Event Target:United Federation Of Planets
- **Pick a random country:**
  - **Where:**
    - Country flag *"jem_hadar_ambush_country"* is set
  - **Copy Techs From:**
    - **Target:** event_target:the_dominion
  - Establish Communications No Message: Event Target:The Dominion
  - +0.1 Create Fleet From Naval Cap
  - **For every owned fleet:**
    - Set fleet flag *"jem_hadar_ambush_fleet"*
- **The newly created fleet:**
  - Set Location: Event Target:Gamma Quadrant Survey Planet
  - Set fleet flag *"jem_hadar_ambush_fleet"*

### Flags set

`gamma_quadrant_survey_started`, `jem_hadar_ambush_country`, `jem_hadar_ambush_fleet`, `sth_event_country`

## Triggered By (1)

Events that fire this event:

- [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.405.md) (`STH_dominion_story.405`) - via option 1 "Continue trying to reach them."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.405.md) (`STH_dominion_story.405`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.405.md) (`STH_dominion_story.405`)
- depth 1: [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.406.md) (`STH_dominion_story.406`) <- **this event**

## Flags set by this event

`gamma_quadrant_survey_started`, `jem_hadar_ambush_country`, `jem_hadar_ambush_fleet`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
