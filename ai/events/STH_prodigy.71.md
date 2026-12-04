# All the World's a Stage

- **Type:** Event
- **ID:** `STH_prodigy.71`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.71](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.71)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** All the World's a Stage (text key `STH_prodigy.71.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_endaprize` ([image](https://www.stnewhorizons.org/pictures/prodigy_endaprize.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

The Protostar answers a distress call from Planet 0042692 and the crew are greeted by representatives of the colony of New Enda-Prize. A colony who were visited by the crew of the Enterprise and grew up idolising the ways of 'Those Old Scientists'.

The colony is suffering from a mysterious plague, from the mysterious Gallows.

## Options (2)

1. Force the shuttle into the Pit.
2. Attempt the repair.

## Option 1 of 2: Force the shuttle into the Pit.

Button text key: `STH_prodigy.71.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - **Modifier:**
        - `factor = 10000`
        - **The owner:**
          - Global flag *"STH_canon_mode_on"* is set
      - Trigger event [STH_prodigy.72](https://www.stnewhorizons.org/ai/events/STH_prodigy.72.md) after 1 days
    - **20:**
      - Trigger event [STH_prodigy.73](https://www.stnewhorizons.org/ai/events/STH_prodigy.73.md) after 1 days

## Option 2 of 2: Attempt the repair.

Button text key: `STH_prodigy.71.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_prodigy.74](https://www.stnewhorizons.org/ai/events/STH_prodigy.74.md) after 1 days
    - **50:**
      - Trigger event [STH_prodigy.75](https://www.stnewhorizons.org/ai/events/STH_prodigy.75.md) after 1 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
