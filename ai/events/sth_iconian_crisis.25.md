# Underground Complex

- **Type:** Event
- **ID:** `sth_iconian_crisis.25`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.25](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.25)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** Underground Complex (text key `sth_iconian_dig_site.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconiaPlanet` ([image](https://www.stnewhorizons.org/pictures/iconiaPlanet.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

\[Leader.GetName\] has reported in - the device has transported the away team deeper within a vast complex somewhere on \[From.Planet.GetName\]. From initial reports, the complex is extremely ancient but advanced, and may be Tkonian or Iconian in nature. Most of the equipment is decayed beyond repair, but some data is still recoverable and from what little data there is a story of what occurred here begins to take place.

A great calamity struck their ancient empire, and the population could no longer sustain themselves on this world.

With only limited support they used their gateway network to abandon the planet and sealed it under a large mountain - to prevent it falling into enemy hands.

The data indicates a small chamber somewhere towards the center of the complex.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Continue Deeper.

## Option 1 of 1: Continue Deeper.

Button text key: `sth_iconian_dig_site.2.a`

### Effects

- **The leader:**
  - +100 Add Experience
- **The owner:**
  - Small Artifact Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
