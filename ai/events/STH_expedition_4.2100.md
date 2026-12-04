# Three Year Mission 1: Mission Complete

- **Type:** Event
- **ID:** `STH_expedition_4.2100`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2100](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Mission Complete (text key `STH_expedition.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerHome` ([image](https://www.stnewhorizons.org/pictures/caretakerHome.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

The mission is complete and all that remains is to debrief the Captain and crew. A lot of experience will have been gained from the mission, with many lives impacted for better or worse.

The expedition leader is free to return to duty whilst the ship will undergo a full refit and a new ship will be provide at the homeworld.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. Congratulations.

## Option 1 of 1: Congratulations.

Button text key: `STH_expedition.300.a`

### Effects

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_hero_ship"* is set
  - Remove ship flag *"sth_expedition_hero_ship"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_hero_fleet"* is set
  - Remove fleet flag *"sth_expedition_hero_fleet"*
  - Set Event Locked: **no**
  - **Set Location:**
    - **Target:** owner.capital_scope
    - +300 Distance
    - +100 Angle
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*
  - Lose trait: **On an Expedition**
  - +400 Add Experience
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Flagship Expedition: To Boldly Go
  - Abort Situation: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
