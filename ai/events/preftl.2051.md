# Dead World

- **Type:** Event
- **ID:** `preftl.2051`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2051](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2051)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Dead World (text key `preftl.2051.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_relic_world` ([image](https://www.stnewhorizons.org/pictures/relic_world.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

On \[Target.GetName\], winds whisper across the empty plains. Dwellings that once housed whole families now stand lifeless and forlorn. Our work is done: the population of \[Target.GetName\] has been eliminated, and the planet is ours for the taking.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target:**
  - Remove modifier **"Ardent Believers"**
  - Remove modifier **"Ardent Believers"**
  - Remove modifier **"Ragged Flags"**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

**Tooltip:** *The population of \[Target.GetName\] is eliminated.* (key `dead_world_tt`)

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- ***Behind the scenes:***
  - **The owner:**
    - Remove country flag *"apocalypse_now"*
  - **Target:**
    - **Every Owned Pop Group:**
      - Kill Single Pop: **yes**
    - Remove planet flag *"has_on_going_observation_situation"*
    - Destroy Colony: **yes**
    - **Observation Outpost:**
      - Dismantle: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
