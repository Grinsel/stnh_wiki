# STH_situation.51

- **Type:** Event
- **ID:** `STH_situation.51`
- **Listed in:** [Events > STH_situation](groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.51](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.51)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Sth Dominion War Tension Window Open: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - **Not:** Country flag *"sth_dominion_war_story_pause_cache_initialized"* is set
  - **Then do:**
    - Sth Refresh Dominion War Story Pause Cache: **yes**
    - Set country flag *"sth_dominion_war_story_pause_cache_initialized"*
  - **If the following is true:**
    - **Not:** Country flag *"sth_dominion_war_progress_cache_current"* is set
  - **Then do:**
    - Sth Refresh Dominion War Progress Cache: **yes**
- **Randomly choose one of:**
  - **150:**
  - **5:**
    - Trigger event [STH_situation.31](STH_situation.31.md)
  - **5:**
    - Trigger event [STH_situation.33](STH_situation.33.md)
  - **2:**
    - Trigger event [STH_situation.34](STH_situation.34.md)
  - **5:**
    - Trigger event [STH_situation.35](STH_situation.35.md)
  - **5:**
    - Trigger event [STH_situation.36](STH_situation.36.md)
  - **5:**
    - Trigger event [STH_situation.38](STH_situation.38.md)
  - **5:**
    - Trigger event [STH_situation.39](STH_situation.39.md)
  - **2:**
    - Trigger event [STH_situation.40](STH_situation.40.md)
  - **5:**
    - Trigger event [STH_situation.41](STH_situation.41.md)
  - **5:**
    - Trigger event [STH_situation.42](STH_situation.42.md)

## Flags set by this event

`sth_dominion_war_story_pause_cache_initialized`

---

[Events index](index.md) | [All areas](../index.md)
