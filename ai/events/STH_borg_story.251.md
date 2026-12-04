# Signal Lost

- **Type:** Event
- **ID:** `STH_borg_story.251`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.251](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.251)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Signal Lost (text key `STH_borg_story.251.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgSphere2` ([image](https://www.stnewhorizons.org/pictures/borgSphere2.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Objective failed. Proximity transceiver signal lost. Detecting chroniton burst near last known target location. \[Root.random_perc\]% probability: Trans-temporal warp drive. Analyze pattern. Vessel identified: Federation Temporal Integrity Commission. Wells Class. USS Relativity.

Chance of retrieving critical drone asset: 0%.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Generate Stored Random Number: **yes**
- Set variable *"random_perc"* = stored_random_number
- **Modulo Variable:**
  - Which: Random Perc
  - `value = 100`
- **Divide Variable:**
  - Which: Random Perc
  - `value = 10`
- Set variable *"random_perc"* = 90

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

### Effects

- Clear Variable: Random Year Offset
- Clear Variable: Years Since Start
- Clear Variable: Future Year Offset
- Clear Variable: Random Perc

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
