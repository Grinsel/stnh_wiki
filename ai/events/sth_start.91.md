# sth_start.91

- **Type:** Event
- **ID:** `sth_start.91`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.91](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.91)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_start.txt`

## Trigger Conditions

The event can only fire if:

- **Any System:**
  - **Any System Planet:**
    - Planet class is **Class M-P (Polar)**
    - **Not:** Has Carrier Flag: Homeworld
    - Is not the capital

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Galaxy Planet:**
  - **Where:**
    - Planet class is **Class M-P (Polar)**
    - **Not:** Has Carrier Flag: Homeworld
  - **Randomly choose one of:**
    - **100:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Cold World Subclass: **yes**
      - Apply modifier **"Class P (Subarctic)"**
    - **20:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Cold World Subclass: **yes**
      - Apply modifier **"Class P (Antarctic)"**
    - **100:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Cold World Subclass: **yes**
      - Apply modifier **"Class P (Snow-Laden)"**
    - **40:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Cold World Subclass: **yes**
      - Apply modifier **"Class M (Bog)"**
    - **30:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Cold World Subclass: **yes**
      - Apply modifier **"Class M (Tundra)"**
    - **20:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Cold World Subclass: **yes**
      - Apply modifier **"Class M (Frost Desert)"**
    - **20:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Cold World Subclass: **yes**
      - Apply modifier **"Class Q (Geothermal)"**
  - *Log: "sth_start.91 - complete"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
