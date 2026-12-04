# Exodus of the Enlightened

- **Type:** Event
- **ID:** `STH_voth_story.3`
- **Listed in:** [Events > STH_voth_story](https://www.stnewhorizons.org/ai/events/groups/sth-voth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_voth_story&selectedEvent=STH_voth_story.3](https://www.stnewhorizons.org/events.html?namespace=STH_voth_story&selectedEvent=STH_voth_story.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_voth_story` (faction: generic, category: story, 4 events)
- **Title:** Exodus of the Enlightened (text key `STH_voth_story.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_city_ship_2` ([image](https://www.stnewhorizons.org/pictures/voth_city_ship_2.webp))
- **Source file:** `STH_voth_story_events.txt`

## Description

Unable to reconcile their discoveries with the rigid doctrines of our society, a group of radical thinkers has chosen self-imposed exile. They have commandeered several city-ships and are preparing to depart for the unknown, seeking a new home where they can pursue knowledge without constraint.

## Options (2)

1. Perhaps a new colony, far from the Ministry's gaze, is what we need.
2. Let them go. Their radical ideas have no place here.

## Option 1 of 2: Perhaps a new colony, far from the Ministry's gaze, is what we need.

Button text key: `STH_voth_story.3.a`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - +2 Skill
  - **Traits:**
    - Trait: Radical thinker
- **The newly created leader:**
  - Set leader flag *"voth_radical_leader"*
- ***Behind the scenes:***
  - **Pick a random owned planet:**
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**
  - **Pick a random owned planet:**
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**

### Flags set

`voth_radical_leader`

## Option 2 of 2: Let them go. Their radical ideas have no place here.

Button text key: `STH_voth_story.3.b`

### Effects

- **Create a new fleet:**
  - **Effect:**
    - Transfer ownership to: ROOT
    - **Create a new ship:**
      - Name: Exodus
      - Random Existing Design: Colony Ship
      - Graphical Culture: Voth 01
    - Set fleet flag *"Exodus_colony_ship"*
- **The newly created fleet:**
  - **Set Location:**
    - **Target:** Root.capital_scope
    - +100 Distance
    - Angle:

### Flags set

`Exodus_colony_ship`

## Triggered By (1)

Events that fire this event:

- [Clerical Edict](https://www.stnewhorizons.org/ai/events/STH_voth_story.2.md) (`STH_voth_story.2`) - via option 2 "The truth cannot be dictated. We will continue the research in secret."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_voth_story.100`](https://www.stnewhorizons.org/ai/events/STH_voth_story.100.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_voth_story.100`](https://www.stnewhorizons.org/ai/events/STH_voth_story.100.md)
- depth 1: [Doctrinal Crisis](https://www.stnewhorizons.org/ai/events/STH_voth_story.1.md) (`STH_voth_story.1`)
- depth 2: [Clerical Edict](https://www.stnewhorizons.org/ai/events/STH_voth_story.2.md) (`STH_voth_story.2`)
- depth 3: [Exodus of the Enlightened](https://www.stnewhorizons.org/ai/events/STH_voth_story.3.md) (`STH_voth_story.3`) <- **this event**

## Flags set by this event

`Exodus_colony_ship`, `voth_radical_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
