# sth_start.90

- **Type:** Event
- **ID:** `sth_start.90`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.90](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.90)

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
    - Planet class is **Class M-O (Temperate)**
    - **Not:** Has Carrier Flag: Homeworld
    - Is not the capital

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Galaxy Planet:**
  - **Where:**
    - Planet class is **Class M-O (Temperate)**
    - **None of these:**
      - Has Carrier Flag: Homeworld
      - Has Carrier Flag: STH Aia Flag
      - Has Carrier Flag: New Montana
  - **Randomly choose one of:**
    - **100:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class M (Swamp)"**
    - **100:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class M (Alpine)"**
    - **100:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class M (Tropical)"**
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class Q (Optimal)"**
    - **100:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class O"**
    - **20:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class Q (Variable)"**
    - **20:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class M (Retinal)"**
    - **50:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class M (Prairie)"**
    - **30:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class M (Temperate)"**
    - **20:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class Q (Fungal)"**
    - **20:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class M (Karst)"**
    - **60:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class M (Subtropical)"**
    - **1:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class Z (Tidal)"**
    - **20:**
      - **Modifier:**
        - `factor = 0`
        - Num Modifiers: more than 2
      - **Modifier:**
        - `factor = 0`
        - Is Wet World Subclass: **yes**
      - Apply modifier **"Class M (Steppe)"**
  - *Log: "sth_start.90 - complete"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
