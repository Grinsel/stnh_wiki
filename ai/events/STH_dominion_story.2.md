# The Hundred

- **Type:** Event
- **ID:** `STH_dominion_story.2`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.2](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Hundred (text key `STH_dominion_story.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

The Hundred have been separated from the Link and sent out into the galaxy. A hundred capsules have been dispersed in every direction.

The Link yearns now for the day when it will be made whole again - though it recognises the value the project offers.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set
- **Not:** Global flag *"stnh_no_events_mode"* is set

## Options (2)

1. Separate one into a hundred and spread them amongst the stars.
2. Remain whole.

## Option 1 of 2: Separate one into a hundred and spread them amongst the stars.

Button text key: `STH_dominion_story.2.a`

### Effects

- **Random Owned Pop Group:**
  - **Where:**
    - Species class is **Morphogenic**
  - Kill Single Pop: **yes**
- ***Behind the scenes:***
  - **If the following is true:**
    - **Count countries where:**
      - Count: more than 30
      - **Where:**
        - This scope exists
        - Is a normal country
        - Is Undine Empire: **no**
  - **Then do:**
    - **Repeat while:**
      - `count = 25`
      - Set The Hundred Anomaly: **yes**
  - **Otherwise:**
    - **Repeat while:**
      - `count = 10`
      - Set The Hundred Anomaly: **yes**

## Option 2 of 2: Remain whole.

Button text key: `STH_dominion_story.2.b`

### Effects

- ***Behind the scenes:***
  - Remove country flag *"the_hundred_started"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
