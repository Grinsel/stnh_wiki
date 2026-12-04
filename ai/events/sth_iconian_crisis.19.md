# Ancient Ruins

- **Type:** Event
- **ID:** `sth_iconian_crisis.19`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.19](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.19)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** Ancient Ruins (text key `sth_iconian_crisis.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconiaPlanet` ([image](https://www.stnewhorizons.org/pictures/iconiaPlanet.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

As \[Leader.GetName\] and \[Leader.GetHisHer\] team beam down to the site of the recent earthquake and the damage to the surrounding landscape is immediately clear. However, the shift in the earth has revealed part of an ancient hidden complex.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Begin work.

## Option 1 of 1: Begin work.

Button text key: `sth_iconian_crisis.19.a`

### Effects

- **The leader:**
  - +100 Add Experience
- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Society Research

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
